import { permanentRedirect } from "next/navigation";

export default function ContactPage() {
  permanentRedirect("/book?ask=1");
}
