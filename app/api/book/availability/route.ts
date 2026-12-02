import { NextResponse } from "next/server";
import {
  datesFullyBusy,
  getSlots,
  isDateBookable,
  londonDateString,
  monthGrid,
} from "@/lib/booking";
import { getGoogleBusyIntervals } from "@/lib/google-calendar";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const year = Number(searchParams.get("year"));
  const month = Number(searchParams.get("month"));
  const date = searchParams.get("date")?.trim() ?? "";

  if (!Number.isFinite(year) || !Number.isFinite(month) || month < 1 || month > 12) {
    return NextResponse.json({ error: "Invalid month." }, { status: 400 });
  }

  const fromIso = `${year}-${String(month).padStart(2, "0")}-01`;
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const toIso = `${year}-${String(month).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;

  const busy = await getGoogleBusyIntervals(fromIso, toIso);
  const fullyBusy = datesFullyBusy(fromIso, toIso, busy);
  const cells = monthGrid(year, month);
  const today = londonDateString();

  const days = cells
    .filter((iso): iso is string => Boolean(iso))
    .map((iso) => ({
      date: iso,
      available: isDateBookable(iso, new Date(), fullyBusy),
    }));

  const slots =
    date && /^\d{4}-\d{2}-\d{2}$/.test(date)
      ? getSlots(date, new Date(), busy)
      : [];

  return NextResponse.json({
    timeZone: "Europe/London",
    today,
    year,
    month,
    days,
    slots,
  });
}
