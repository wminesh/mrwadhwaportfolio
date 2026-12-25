import { storeSetupProcurementStudy } from "./store-setup-procurement";
import { xcelMasterclassesStudy } from "./xcel-masterclasses";
import { xcelCtaButtonTestStudy } from "./xcel-cta-button-test";
import { healthqRehabMarketingSetupStudy } from "./healthq-rehab-marketing-setup";
import { platformReliabilityStudy } from "./platform-reliability";
import { tynkerAppRedesignStudy } from "./tynker-app-redesign";
import { waltzStudy } from "./waltz";
import { strongMeStudy } from "./strongme";
import { tradePixelStudy } from "./trade-pixel";
import { sherpaStudy } from "./sherpa";
import type { CaseStudy } from "./types";

export * from "./types";
export {
  storeSetupProcurementStudy,
  xcelMasterclassesStudy,
  xcelCtaButtonTestStudy,
  healthqRehabMarketingSetupStudy,
  platformReliabilityStudy,
  tynkerAppRedesignStudy,
  waltzStudy,
  strongMeStudy,
  tradePixelStudy,
  sherpaStudy,
};

export const FLAGSHIP_CASE_STUDIES: CaseStudy[] = [
  storeSetupProcurementStudy,
  xcelMasterclassesStudy,
  healthqRehabMarketingSetupStudy,
  platformReliabilityStudy,
  tynkerAppRedesignStudy,
];

export const PERSONAL_CASE_STUDIES: CaseStudy[] = [
  waltzStudy,
  strongMeStudy,
  tradePixelStudy,
  sherpaStudy,
];

export const ALL_CASE_STUDIES: CaseStudy[] = [
  storeSetupProcurementStudy,
  xcelMasterclassesStudy,
  xcelCtaButtonTestStudy,
  healthqRehabMarketingSetupStudy,
  platformReliabilityStudy,
  tynkerAppRedesignStudy,
];

export const PERSONAL_LAB_STUDIES: CaseStudy[] = PERSONAL_CASE_STUDIES;

export const ALL_WORK_STUDIES: CaseStudy[] = [
  ...ALL_CASE_STUDIES,
  ...PERSONAL_CASE_STUDIES,
];

export function isPersonalCaseStudy(slug: string): boolean {
  return PERSONAL_LAB_STUDIES.some((item) => item.slug === slug);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return ALL_WORK_STUDIES.find((item) => item.slug === slug);
}

export function getCaseStudyHref(study: Pick<CaseStudy, "slug" | "href">): string {
  return study.href ?? `/work/${study.slug}`;
}

export function getAdjacentCaseStudies(slug: string): {
  prevStudy: CaseStudy | null;
  nextStudy: CaseStudy | null;
} {
  const list = isPersonalCaseStudy(slug)
    ? PERSONAL_LAB_STUDIES
    : ALL_CASE_STUDIES;
  const total = list.length;
  const currentIndex = list.findIndex((item) => item.slug === slug);

  if (currentIndex === -1 || total === 0) {
    return { prevStudy: null, nextStudy: null };
  }

  return {
    prevStudy: list[(currentIndex - 1 + total) % total],
    nextStudy: list[(currentIndex + 1) % total],
  };
}
