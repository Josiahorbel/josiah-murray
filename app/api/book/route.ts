import { NextResponse } from "next/server";
import { getSlots, postWebhook, validateBooking } from "@/lib/booking";
import { sendBookingEmail } from "@/lib/email";
import {
  createGoogleIntroEvent,
  getGoogleBusyIntervals,
} from "@/lib/google-calendar";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = validateBooking(body);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  const busy = await getGoogleBusyIntervals(result.value.date, result.value.date);
  const slot = getSlots(result.value.date, new Date(), busy).find(
    (item) => item.time === result.value.time,
  );
  if (!slot?.available) {
    return NextResponse.json(
      { error: "That time is no longer available. Please pick another slot." },
      { status: 409 },
    );
  }

  if (!(await sendBookingEmail(result.value))) {
    return NextResponse.json(
      {
        error:
          "Sorry, I couldn't send your booking just now. Please try again in a moment.",
      },
      { status: 502 },
    );
  }

  await Promise.all([
    createGoogleIntroEvent(result.value),
    postWebhook(process.env.BOOKING_WEBHOOK_URL, {
      type: "booking",
      ...result.value,
    }).catch(() => undefined),
  ]);

  return NextResponse.json({ ok: true });
}
