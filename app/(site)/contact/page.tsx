import { redirect } from "next/navigation";

export default function ContactPage() {
  redirect("/book?ask=1");
}
