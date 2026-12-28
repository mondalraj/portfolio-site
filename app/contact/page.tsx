import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send Rajib Mondal a message or book a 30-minute call.",
};

export default function ContactPage() {
  const fallback = site.email
    ? { href: `mailto:${site.email}`, label: `email ${site.email}` }
    : { href: site.linkedin, label: "message me on LinkedIn" };

  return (
    <div className="wrap page split">
      <div>
        <h1>Contact</h1>
        <p className="lede">
          Send me a message here, or{" "}
          <a href={fallback.href}>{fallback.label}</a>.
        </p>
      </div>
      <ContactForm fallback={fallback} />
    </div>
  );
}
