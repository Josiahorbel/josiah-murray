export const BOOKING = {
  timeZone: "Europe/London",
  slotMinutes: 30,
  startHour: 10,
  endHour: 16,
  weekdaysOnly: true,
  /** Lunch and late-afternoon times that should never be offered. */
  excludedTimes: ["12:00", "12:30", "15:00"] as readonly string[],
} as const;

export const INTEREST_OPTIONS = [
  "Event shoot",
  "Mini commercial",
  "Brand story",
  "Product shoot",
  "Donation appeal",
  "Documentary",
  "I don't know",
  "Other",
] as const;

export type InterestOption = (typeof INTEREST_OPTIONS)[number];

export const ORGANISATION_TYPES = [
  { label: "Registered company", noun: "company" },
  { label: "Registered charity", noun: "charity" },
  { label: "CIC", noun: "organisation" },
  { label: "Sole trader", noun: "venture" },
] as const;

export type OrganisationType = (typeof ORGANISATION_TYPES)[number]["label"];

export const BOOKING_LIMITS = {
  short: 120,
  email: 254,
  long: 1500,
} as const;

export function needsSummary(type: string) {
  return type === "Sole trader";
}

export function organisationNoun(type: string) {
  return (
    ORGANISATION_TYPES.find((option) => option.label === type)?.noun ??
    "organisation"
  );
}

export type BookingPayload = {
  name: string;
  email: string;
  company: string;
  organisationType: OrganisationType;
  summary: string;
  website: string;
  interest: InterestOption;
  message: string;
  date: string;
  time: string;
};

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export type BusyInterval = {
  start: string;
  end: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function londonDateString(date = new Date()) {
  return date.toLocaleDateString("en-CA", { timeZone: BOOKING.timeZone });
}

export function londonMinutesNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: BOOKING.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
  const minute = Number(
    parts.find((part) => part.type === "minute")?.value ?? 0,
  );
  return hour * 60 + minute;
}

export function parseISODate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day };
}

export function weekdayIndex(iso: string) {
  const { year, month, day } = parseISODate(iso);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

export function isWeekend(iso: string) {
  const day = weekdayIndex(iso);
  return day === 0 || day === 6;
}

export function isFriday(iso: string) {
  return weekdayIndex(iso) === 5;
}

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

/** Second Monday of a calendar month (UTC date parts). */
export function secondMondayOfMonth(year: number, month: number) {
  let day = 1;
  while (day <= 7) {
    const iso = `${year}-${pad2(month)}-${pad2(day)}`;
    if (weekdayIndex(iso) === 1) {
      return `${year}-${pad2(month)}-${pad2(day + 7)}`;
    }
    day += 1;
  }
  return `${year}-${pad2(month)}-01`;
}

export function isSecondMonday(iso: string) {
  const { year, month } = parseISODate(iso);
  return iso === secondMondayOfMonth(year, month);
}

export function isRuleBlocked(iso: string) {
  if (BOOKING.weekdaysOnly && isWeekend(iso)) return true;
  if (isFriday(iso)) return true;
  if (isSecondMonday(iso)) return true;
  return false;
}

export function isDateBookable(
  iso: string,
  now = new Date(),
  busyDates?: ReadonlySet<string>,
) {
  if (iso < londonDateString(now)) return false;
  if (isRuleBlocked(iso)) return false;
  if (busyDates?.has(iso)) return false;
  return true;
}

function slotRangeUtc(iso: string, time: string) {
  const [hour, minute] = time.split(":").map(Number);
  const startLocal = `${iso}T${pad2(hour)}:${pad2(minute)}:00`;
  // Interpret as Europe/London wall time via formatting offset at that instant.
  // Use a provisional UTC date then adjust with London offset.
  const provisional = new Date(`${startLocal}Z`);
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: BOOKING.timeZone,
    timeZoneName: "shortOffset",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const tzPart =
    formatter
      .formatToParts(provisional)
      .find((part) => part.type === "timeZoneName")?.value ?? "GMT";
  const match = tzPart.match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/);
  let offsetMinutes = 0;
  if (match) {
    const sign = match[1] === "-" ? -1 : 1;
    offsetMinutes =
      sign *
      (Number(match[2]) * 60 + Number(match[3] ?? 0));
  }
  const startMs =
    Date.UTC(
      Number(iso.slice(0, 4)),
      Number(iso.slice(5, 7)) - 1,
      Number(iso.slice(8, 10)),
      hour,
      minute,
      0,
    ) - offsetMinutes * 60_000;
  const endMs = startMs + BOOKING.slotMinutes * 60_000;
  return { startMs, endMs };
}

export function intervalOverlapsSlot(
  iso: string,
  time: string,
  busy: BusyInterval[],
) {
  const { startMs, endMs } = slotRangeUtc(iso, time);
  return busy.some((item) => {
    const busyStart = Date.parse(item.start);
    const busyEnd = Date.parse(item.end);
    if (Number.isNaN(busyStart) || Number.isNaN(busyEnd)) return false;
    return busyStart < endMs && busyEnd > startMs;
  });
}

export function datesFullyBusy(
  fromIso: string,
  toIso: string,
  busy: BusyInterval[],
  now = new Date(),
) {
  const blocked = new Set<string>();
  const from = parseISODate(fromIso);
  const to = parseISODate(toIso);
  const cursor = new Date(Date.UTC(from.year, from.month - 1, from.day));
  const end = new Date(Date.UTC(to.year, to.month - 1, to.day));

  while (cursor <= end) {
    const iso = cursor.toISOString().slice(0, 10);
    if (!isRuleBlocked(iso) && iso >= londonDateString(now)) {
      const slots = getSlots(iso, now, busy);
      if (slots.length > 0 && slots.every((slot) => !slot.available)) {
        blocked.add(iso);
      }
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return blocked;
}

export function getSlots(
  iso: string,
  now = new Date(),
  busy: BusyInterval[] = [],
) {
  const slots: { time: string; available: boolean }[] = [];
  const today = londonDateString(now);
  const currentMinutes = londonMinutesNow(now);

  for (
    let minutes = BOOKING.startHour * 60;
    minutes < BOOKING.endHour * 60;
    minutes += BOOKING.slotMinutes
  ) {
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    const time = `${pad2(hour)}:${pad2(minute)}`;
    if (BOOKING.excludedTimes.includes(time)) continue;
    const inFuture = iso !== today || minutes > currentMinutes;
    const available =
      isDateBookable(iso, now) &&
      inFuture &&
      !intervalOverlapsSlot(iso, time, busy);
    slots.push({ time, available });
  }

  return slots;
}

export function monthGrid(year: number, month: number) {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const startWeekday = (first.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (string | null)[] = [];

  for (let i = 0; i < startWeekday; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = `${year}-${pad2(month)}-${pad2(day)}`;
    cells.push(iso);
  }
  while (cells.length % 7 !== 0) cells.push(null);

  return cells;
}

export function shiftMonth(year: number, month: number, delta: number) {
  const date = new Date(Date.UTC(year, month - 1 + delta, 1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
}

export function isInterestOption(value: string): value is InterestOption {
  return (INTEREST_OPTIONS as readonly string[]).includes(value);
}

export function isOrganisationType(value: string): value is OrganisationType {
  return ORGANISATION_TYPES.some((option) => option.label === value);
}

export function isValidEmail(value: string) {
  return value.length <= BOOKING_LIMITS.email && emailPattern.test(value);
}

export function validateBooking(input: unknown) {
  if (!input || typeof input !== "object") {
    return { ok: false as const, error: "Please complete the form." };
  }

  const data = input as Record<string, unknown>;
  const read = (key: string) =>
    typeof data[key] === "string" ? (data[key] as string).trim() : "";
  const name = read("name");
  const email = read("email");
  const company = read("company");
  const organisationType = read("organisationType");
  const summary = needsSummary(organisationType) ? read("summary") : "";
  const website = needsSummary(organisationType) ? "" : read("website");
  const interestRaw = read("interest");
  const message = read("message");
  const date = read("date");
  const time = read("time");

  if (!name) return { ok: false as const, error: "First name is required." };
  if (!isValidEmail(email)) {
    return { ok: false as const, error: "A valid email is required." };
  }
  if (!company) {
    return { ok: false as const, error: "Organisation name is required." };
  }
  if (!isOrganisationType(organisationType)) {
    return { ok: false as const, error: "Please select an organisation type." };
  }
  if (needsSummary(organisationType) && !summary) {
    return { ok: false as const, error: "Please add a short summary." };
  }
  if (!needsSummary(organisationType) && !website) {
    return { ok: false as const, error: "Please add your website name." };
  }
  if (!isInterestOption(interestRaw)) {
    return { ok: false as const, error: "Please select what you'd like to make." };
  }
  if (!message) {
    return { ok: false as const, error: "Please describe what you'd like." };
  }
  if (
    name.length > BOOKING_LIMITS.short ||
    company.length > BOOKING_LIMITS.short ||
    summary.length > BOOKING_LIMITS.long ||
    website.length > BOOKING_LIMITS.email ||
    message.length > BOOKING_LIMITS.long
  ) {
    return { ok: false as const, error: "One of your answers is too long." };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !isDateBookable(date)) {
    return { ok: false as const, error: "Please pick an available date." };
  }
  const slot = getSlots(date).find((item) => item.time === time);
  if (!slot?.available) {
    return { ok: false as const, error: "Please pick an available time." };
  }

  return {
    ok: true as const,
    value: {
      name,
      email,
      company,
      organisationType,
      summary,
      website,
      interest: interestRaw,
      message,
      date,
      time,
    } satisfies BookingPayload,
  };
}

export function validateContact(input: unknown) {
  if (!input || typeof input !== "object") {
    return { ok: false as const, error: "Please complete the form." };
  }

  const data = input as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name) return { ok: false as const, error: "Name is required." };
  if (!emailPattern.test(email)) {
    return { ok: false as const, error: "A valid email is required." };
  }
  if (message.length < 8) {
    return { ok: false as const, error: "Please write a short message." };
  }
  if (
    name.length > BOOKING_LIMITS.short ||
    email.length > BOOKING_LIMITS.email ||
    message.length > 5000
  ) {
    return { ok: false as const, error: "Your message is too long." };
  }

  return {
    ok: true as const,
    value: { name, email, message } satisfies ContactPayload,
  };
}

export async function postWebhook(url: string | undefined, payload: unknown) {
  if (!url) return;
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
