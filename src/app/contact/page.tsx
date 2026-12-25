import type { Metadata } from "next";
import { ContactFormSection } from "@/components/contact/ContactFormSection";

export const metadata: Metadata = {
  title: "Contact — Let's Talk",
  description:
    "Get in touch with Amrut Achari for frontend development, full-stack internships, AI web prototypes, or collaborations.",
};

export default function ContactPage() {
  return <ContactFormSection />;
}
