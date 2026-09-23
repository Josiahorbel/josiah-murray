export const BOOKING = {
  timeZone: "Europe/London",
  slotMinutes: 30,
  startHour: 10,
  endHour: 16,
  weekdaysOnly: true,
} as const;

export type BookingPayload = {
  name: string;
  email: string;
  company?: string;
  message?: string;
  date: string;
  time: string;
};

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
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

export function isDateBookable(iso: string, now = new Date()) {
  if (iso < londonDateString(now)) return false;
  if (BOOKING.weekdaysOnly && isWeekend(iso)) return false;
  return true;
}

export function getSlots(iso: string, now = new Date()) {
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
    const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
    const available =
      isDateBookable(iso, now) &&
      (iso !== today || minutes > currentMinutes);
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
    const iso = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    cells.push(iso);
  }
  while (cells.length % 7 !== 0) cells.push(null);

  return cells;
}

export function shiftMonth(year: number, month: number, delta: number) {
  const date = new Date(Date.UTC(year, month - 1 + delta, 1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
}

export function validateBooking(input: unknown) {
  if (!input || typeof input !== "object") {
    return { ok: false as const, error: "Please complete the form." };
  }

  const data = input as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const company =
    typeof data.company === "string" ? data.company.trim() : undefined;
  const message =
    typeof data.message === "string" ? data.message.trim() : undefined;
  const date = typeof data.date === "string" ? data.date.trim() : "";
  const time = typeof data.time === "string" ? data.time.trim() : "";

  if (!name) return { ok: false as const, error: "Name is required." };
  if (!emailPattern.test(email)) {
    return { ok: false as const, error: "A valid email is required." };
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
    value: { name, email, company, message, date, time } satisfies BookingPayload,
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
