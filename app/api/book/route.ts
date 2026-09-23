import { NextResponse } from "next/server";
import { postWebhook, validateBooking } from "@/lib/booking";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = validateBooking(body);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  // Later: create a Google Calendar event here, then keep the webhook as a backup.
  await postWebhook(process.env.BOOKING_WEBHOOK_URL, {
    type: "booking",
    ...result.value,
  });

  return NextResponse.json({ ok: true });
}
