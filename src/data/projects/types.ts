export type CaseStudyBlock =
  | {
      type: "prose";
      paragraphs: string[];
    }
  | {
      type: "list";
      heading?: string;
      ordered?: boolean;
      items: { label?: string; text: string }[];
    }
  | {
      type: "math";
      heading?: string;
      lines: {
        key: string;
        value: string;
        note?: string;
        highlight?: boolean;
      }[];
    }
  | {
      type: "comparison";
      left: { badge: string; title: string; points: string[] };
      right: { badge: string; title: string; points: string[] };
    }
  | {
      type: "table";
      columns: string[];
      rows: string[][];
    }
  | {
      type: "funnel";
      heading?: string;
      stages: {
        stage: string;
        metric: string;
        share: string;
        widthPct: number;
        detail: string;
      }[];
    }
  | {
      type: "timeline";
      heading?: string;
      steps: { window: string; title: string; detail: string }[];
    }
  | {
      type: "ab-switcher";
      heading?: string;
      intro?: string;
      variants: {
        id: string;
        label: string;
        metric: string;
        audience: string;
        image: string;
        width: number;
        height: number;
        note: string;
      }[];
    }
  | {
      type: "channel-tabs";
      heading?: string;
      channels: {
        id: string;
        label: string;
        metric: string;
        cadence: string;
        summary: string;
        bullets: string[];
      }[];
    }
  | {
      type: "lifecycle";
      heading?: string;
      intro?: string;
      stages: {
        id: string;
        step: string;
        title: string;
        goal: string;
        capabilities: string[];
      }[];
    }
  | {
      type: "media-grid";
      heading?: string;
      columns?: 2 | 3;
      items: {
        src: string;
        alt: string;
        title?: string;
        caption: string;
        badge?: string;
        width?: number;
        height?: number;
        kind?: "image" | "pdf";
      }[];
    }
  | {
      type: "link-card";
      badge?: string;
      title: string;
      summary: string;
      href: string;
      ctaLabel?: string;
    };

export interface CaseStudyBeat {
  beat: string;
  title: string;
  status: "verified" | "placeholder";
  content: string;
  tldr?: string;
  blocks?: CaseStudyBlock[];
}

export type CaseStudyCategory =
  | "Enterprise Ops"
  | "EdTech & Growth"
  | "Marketing"
  | "Product";

export interface CaseStudyJob {
  company: string;
  role: string;
  period: string;
}

export interface CaseStudy {
  index: string;
  slug: string;
  href?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  category: CaseStudyCategory;
  tags: string[];
  eyebrow: string;
  title: string;
  hook: string;
  heroMetric: string;
  heroMetricLabel: string;
  job: CaseStudyJob;
  metrics: { label: string; scope?: string }[];
  tldrBeats?: CaseStudyBeat[];
  beats: CaseStudyBeat[];
  evidenceGaps: string[];
}
