import type { Metadata } from "next";
import { CaseStudyPageShell } from "@/components/work/CaseStudyPageShell";
import { strongMeStudy } from "@/data/projects/strongme";

export const metadata: Metadata = {
  title: "StrongMe (Iron & Signal) — Local-First Workout PWA | Minesh Wadhwa",
  description:
    "Mobile-first, local-first strength-training PWA built with React 19, TypeScript, Vite 6, Tailwind CSS v4, and Supabase.",
};

export default function StrongMePage() {
  return <CaseStudyPageShell study={strongMeStudy} />;
}
