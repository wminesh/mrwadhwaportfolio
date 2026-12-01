import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ALL_CASE_STUDIES, getCaseStudyHref } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Minesh Wadhwa",
  description:
    "Product case studies and experiments across retail systems, EdTech growth, and platform reliability.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeader
          index="03"
          label="PROJECT ARCHIVE"
          title="Projects & Case Studies"
          aside="Flagship product builds and bounded growth experiments."
        />

        <div className="grid grid-cols-1 border-t border-l border-hairline md:grid-cols-2">
          {ALL_CASE_STUDIES.map((study) => (
            <div key={study.slug} className="flex">
              <CaseStudyCard study={study} href={getCaseStudyHref(study)} />
            </div>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
