import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPageShell } from "@/components/work/CaseStudyPageShell";
import { ALL_WORK_STUDIES, getCaseStudyBySlug } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_WORK_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return {
      title: "Case Study — Minesh Wadhwa",
    };
  }

  return {
    title: `${study.title} — Minesh Wadhwa`,
    description: study.hook,
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    notFound();
  }

  return <CaseStudyPageShell study={study} />;
}
