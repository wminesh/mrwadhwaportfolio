import type { Metadata } from "next";
import { CaseStudyPageShell } from "@/components/work/CaseStudyPageShell";
import { sherpaStudy } from "@/data/projects/sherpa";

export const metadata: Metadata = {
  title: "Sherpa — Evidence-Led Job Application Support | Minesh Wadhwa",
  description:
    "Gated multi-agent workflow and review dashboard evaluating PM roles against a canonical profile with zero fabrication.",
};

export default function SherpaPage() {
  return <CaseStudyPageShell study={sherpaStudy} />;
}
