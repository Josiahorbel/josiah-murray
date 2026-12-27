import { NextResponse } from "next/server";
import { postWebhook, validateContact } from "@/lib/booking";
import { sendContactEmail } from "@/lib/email";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = validateContact(body);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  if (!(await sendContactEmail(result.value))) {
    return NextResponse.json(
      {
        error:
          "Sorry, I couldn't send your message just now. Please try again in a moment.",
      },
      { status: 502 },
    );
  }

  await postWebhook(process.env.CONTACT_WEBHOOK_URL, {
    type: "contact",
    ...result.value,
  }).catch(() => undefined);

  return NextResponse.json({ ok: true });
}
