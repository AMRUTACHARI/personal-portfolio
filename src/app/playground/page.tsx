import type { Metadata } from "next";
import { PlaygroundClient } from "@/components/playground/PlaygroundClient";

export const metadata: Metadata = {
  title: "Playground — Interactive Frontend Experiments",
  description:
    "Live sandboxed HTML/CSS/JS editor, colour palette & gradient generators, CSS motion studies, and JavaScript experiments by Amrut Achari.",
};

export default function PlaygroundPage() {
  return <PlaygroundClient />;
}
