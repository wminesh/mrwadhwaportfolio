import { storeSetupProcurementStudy } from "./store-setup-procurement";
import { xcelMasterclassesStudy } from "./xcel-masterclasses";
import { xcelCtaButtonTestStudy } from "./xcel-cta-button-test";
import { healthqRehabMarketingSetupStudy } from "./healthq-rehab-marketing-setup";
import { platformReliabilityStudy } from "./platform-reliability";
import { tynkerAppRedesignStudy } from "./tynker-app-redesign";
import type { CaseStudy } from "./types";

export * from "./types";
export {
  storeSetupProcurementStudy,
  xcelMasterclassesStudy,
  xcelCtaButtonTestStudy,
  healthqRehabMarketingSetupStudy,
  platformReliabilityStudy,
  tynkerAppRedesignStudy,
};

export const FLAGSHIP_CASE_STUDIES: CaseStudy[] = [
  storeSetupProcurementStudy,
  xcelMasterclassesStudy,
  healthqRehabMarketingSetupStudy,
  platformReliabilityStudy,
  tynkerAppRedesignStudy,
];

export const ALL_CASE_STUDIES: CaseStudy[] = [
  storeSetupProcurementStudy,
  xcelMasterclassesStudy,
  xcelCtaButtonTestStudy,
  healthqRehabMarketingSetupStudy,
  platformReliabilityStudy,
  tynkerAppRedesignStudy,
];

export function getCaseStudyHref(study: Pick<CaseStudy, "slug" | "href">): string {
  return study.href ?? `/work/${study.slug}`;
}

export function getAdjacentCaseStudies(slug: string): {
  prevStudy: CaseStudy | null;
  nextStudy: CaseStudy | null;
} {
  const total = FLAGSHIP_CASE_STUDIES.length;
  const currentIndex = FLAGSHIP_CASE_STUDIES.findIndex(
    (item) => item.slug === slug
  );

  if (currentIndex === -1 || total === 0) {
    return { prevStudy: null, nextStudy: null };
  }

  return {
    prevStudy: FLAGSHIP_CASE_STUDIES[(currentIndex - 1 + total) % total],
    nextStudy: FLAGSHIP_CASE_STUDIES[(currentIndex + 1) % total],
  };
}
