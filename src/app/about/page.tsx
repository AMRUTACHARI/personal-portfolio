import type { Metadata } from "next";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About — Amrut Achari",
  description:
    "Learn about Amrut Achari, a BCA student and Frontend Developer & Creative Technologist from Karnataka, India.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
