import { BOOKING, type BookingPayload, type BusyInterval } from "@/lib/booking";
import { createSign } from "crypto";

function calendarId() {
  return process.env.GOOGLE_CALENDAR_ID?.trim() || "";
}

function serviceEmail() {
  return process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() || "";
}

function privateKey() {
  return (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n").trim();
}

export function isGoogleCalendarConfigured() {
  return Boolean(calendarId() && serviceEmail() && privateKey());
}

function base64Url(input: string | Buffer) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getAccessToken() {
  const email = serviceEmail();
  const key = privateKey();
  if (!email || !key) return null;

  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(
    JSON.stringify({
      iss: email,
      scope: "https://www.googleapis.com/auth/calendar",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const unsigned = `${header}.${claim}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const signature = signer
    .sign(key)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
  const jwt = `${unsigned}.${signature}`;

  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion: jwt,
  });

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string };
  return data.access_token ?? null;
}

/** FreeBusy intervals in the range. Empty when Google is not configured. */
export async function getGoogleBusyIntervals(
  timeMinIso: string,
  timeMaxIso: string,
): Promise<BusyInterval[]> {
  if (!isGoogleCalendarConfigured()) return [];

  try {
    const token = await getAccessToken();
    if (!token) return [];

    const res = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        timeMin: `${timeMinIso}T00:00:00Z`,
        timeMax: `${timeMaxIso}T23:59:59Z`,
        timeZone: BOOKING.timeZone,
        items: [{ id: calendarId() }],
      }),
    });

    if (!res.ok) return [];
    const data = (await res.json()) as {
      calendars?: Record<string, { busy?: BusyInterval[] }>;
    };
    return data.calendars?.[calendarId()]?.busy ?? [];
  } catch {
    return [];
  }
}

function addMinutesToTime(time: string, minutes: number) {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + minutes;
  const hour = Math.floor(total / 60);
  const minute = total % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

/** Creates the intro event when Google is configured. No-ops otherwise. */
export async function createGoogleIntroEvent(booking: BookingPayload) {
  if (!isGoogleCalendarConfigured()) return { created: false as const };

  try {
    const token = await getAccessToken();
    if (!token) return { created: false as const };

    const endTime = addMinutesToTime(booking.time, BOOKING.slotMinutes);
    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId())}/events`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          summary: `Intro call · ${booking.name} (${booking.interest})`,
          description: [
            `Name: ${booking.name}`,
            `Email: ${booking.email}`,
            `Organisation: ${booking.company} (${booking.organisationType})`,
            booking.summary
              ? `Summary: ${booking.summary}`
              : `Website: ${booking.website}`,
            `Project: ${booking.interest}`,
            `What they'd like: ${booking.message}`,
          ]
            .filter(Boolean)
            .join("\n"),
          start: {
            dateTime: `${booking.date}T${booking.time}:00`,
            timeZone: BOOKING.timeZone,
          },
          end: {
            dateTime: `${booking.date}T${endTime}:00`,
            timeZone: BOOKING.timeZone,
          },
          attendees: [{ email: booking.email }],
        }),
      },
    );

    if (!res.ok) return { created: false as const };
    return { created: true as const };
  } catch {
    return { created: false as const };
  }
}
