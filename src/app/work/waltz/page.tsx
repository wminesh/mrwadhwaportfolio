import type { Metadata } from "next";
import { CaseStudyPageShell } from "@/components/work/CaseStudyPageShell";
import { waltzStudy } from "@/data/projects/waltz";

export const metadata: Metadata = {
  title: "Waltz — Local-first PM Second Brain | Minesh Wadhwa",
  description:
    "Local-first PM workspace built with Next.js, TypeScript, and SQLite linking projects, meetings, decisions, tasks, and stakeholders.",
};

export default function WaltzPage() {
  return <CaseStudyPageShell study={waltzStudy} />;
}
