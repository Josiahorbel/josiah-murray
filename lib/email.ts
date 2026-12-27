import { createHash } from "crypto";
import { Resend } from "resend";
import type { BookingPayload, ContactPayload } from "@/lib/booking";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ");
}

async function sendNotification({
  kind,
  subject,
  replyTo,
  fields,
}: {
  kind: string;
  subject: string;
  replyTo: string;
  fields: [label: string, value: string][];
}) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.BOOKING_FROM_EMAIL?.trim();
  const to = process.env.BOOKING_TO_EMAIL?.trim();

  if (!apiKey || !from || !to) {
    console.error(`[email] ${kind} not sent: Resend is not configured.`);
    return false;
  }

  const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#040a12">${fields
    .map(
      ([label, value]) =>
        `<p style="margin:0 0 14px"><strong>${escapeHtml(label)}</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`,
    )
    .join("")}</div>`;

  const hash = createHash("sha256")
    .update(JSON.stringify([from, to, subject, replyTo, text]))
    .digest("hex");

  try {
    const { error } = await new Resend(apiKey).emails.send(
      { from, to: [to], replyTo, subject: oneLine(subject), text, html },
      { idempotencyKey: `${kind}/${hash}` },
    );
    if (error) {
      console.error(`[email] ${kind} failed: ${error.message}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error(`[email] ${kind} failed`, error);
    return false;
  }
}

export function sendBookingEmail(booking: BookingPayload) {
  const day = new Date(`${booking.date}T12:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return sendNotification({
    kind: "booking",
    subject: `New intro call: ${booking.name} from ${booking.company} (${booking.date} ${booking.time})`,
    replyTo: booking.email,
    fields: [
      ["When", `${day} at ${booking.time} (UK time, 30 minutes)`],
      ["First name", booking.name],
      ["Email", booking.email],
      ["Organisation", booking.company],
      ["Organisation type", booking.organisationType],
      booking.summary ? ["Summary", booking.summary] : ["Website", booking.website],
      ["They'd like", booking.interest],
      ["About the video", booking.message],
    ],
  });
}

export function sendContactEmail(contact: ContactPayload) {
  return sendNotification({
    kind: "contact",
    subject: `${contact.name}: ${contact.email}`,
    replyTo: contact.email,
    fields: [
      ["From", contact.name],
      ["Email", contact.email],
      ["Message", contact.message],
    ],
  });
}
