import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sheshakanth RA — open to internships, freelance, and interesting problems. Replies within 24 hours.",
};

export default function ContactPage() {
  return (
    <div className="pt-14">
      <Contact />
    </div>
  );
}
