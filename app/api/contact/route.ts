import { NextResponse } from "next/server";
import { postWebhook, validateContact } from "@/lib/booking";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = validateContact(body);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  await postWebhook(process.env.CONTACT_WEBHOOK_URL, {
    type: "contact",
    ...result.value,
  });

  return NextResponse.json({ ok: true });
}
