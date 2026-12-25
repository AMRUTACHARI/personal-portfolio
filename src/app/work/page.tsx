import type { Metadata } from "next";
import { WorkArchiveClient } from "@/components/projects/WorkArchiveClient";

export const metadata: Metadata = {
  title: "Work — Selected Projects & Case Studies",
  description:
    "Explore AI-powered and full-stack software projects by Amrut Achari, including ATMOS AI, FLORAai, GROSSFIT AI, and AgentOS.",
};

export default function WorkPage() {
  return <WorkArchiveClient />;
}
