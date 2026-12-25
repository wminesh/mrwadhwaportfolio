export interface TimelineMinorEvent {
  id: string;
  /** Short left-column tag shown once the scroll comet reaches this point (e.g. "LAUNCH · AI Catalog") */
  badge: string;
  /** Primary 1-line achievement shown once reached */
  title: string;
  /** Optional expanded context revealed on hover/focus */
  detail?: string;
  /** Optional right-aligned unit/team tag */
  meta?: string;
  /** Optional case study route link */
  href?: string;
}

export interface TimelineMajorEvent {
  id: string;
  /** Top badge on the sticky left anchor (e.g. "MAJOR · JOB" or "MAJOR · EDUCATION") */
  badge?: string;
  period: string;
  company: string;
  role: string;
  location?: string;
  /** Highlighted copper metric line at the top of the 1-column card */
  headlineMetrics: string;
  /** Summary paragraph inside the 1-column card */
  summary: string;
  /**
   * Minor events (launches, starts, stops, certifications, etc.) interleaved below this major event.
   * Add, remove, or reorder items freely — scroll thresholds are measured dynamically from the DOM.
   */
  minorEvents?: TimelineMinorEvent[];
}

/**
 * Single source of truth for the Experience & Credentials scroll timeline.
 * Add or reorder Major Events (jobs/education) and Minor Events (launches/starts/stops) here;
 * CareerTimeline automatically computes all scroll trigger coordinates from the rendered DOM.
 */
export const CAREER_TIMELINE_EVENTS: TimelineMajorEvent[] = [
  {
    id: "lowes",
    badge: "MAJOR · JOB",
    period: "Sep 2024 – Present",
    company: "Lowe's India",
    role: "Senior Product Manager",
    location: "Bangalore",
    headlineMetrics: "Lower costs · Reliable platforms · Faster procurement",
    summary:
      "Made incident handling consistent and kept company-wide platforms highly reliable.",
    minorEvents: [
      {
        id: "iimb-egmp",
        badge: "EDUCATION · 2025 – 2026",
        title:
          "Completed IIM Bangalore's Executive General Management Program",
        detail:
          "Executive general management curriculum alongside Senior PM role at Lowe's India.",
        meta: "IIM Bangalore",
      },
      {
        id: "lowes-store-setup-procurement",
        badge: "LAUNCH · Store Setup",
        title:
          "Standardized store-type templates sped up hardware procurement planning",
        detail:
          "Replaced manual spreadsheet planning with store-type hardware templates, senior-engineer overrides, and Excel compatibility.",
        meta: "Infra & Ops BU",
        href: "/work/store-setup-procurement",
      },
      {
        id: "lowes-atom",
        badge: "DELIVERED · ATOM",
        title:
          "ATOM, an asset management platform, cut yearly costs",
        detail:
          "Connected operations, finance, and infrastructure teams on one enterprise asset lifecycle platform.",
        meta: "Infra & Ops BU",
      },
      {
        id: "lowes-reliability-start",
        badge: "START · Sep 2024",
        title: "Started with Lowe's Reliability Engineering Team",
        detail:
          "Built KPI frameworks, live operational health dashboards, and automated order-recovery triggers.",
        meta: "Reliability Engg",
        href: "/work/platform-reliability",
      },
    ],
  },
  {
    id: "hype",
    badge: "MAJOR · JOB",
    period: "Oct 2023 – Nov 2024",
    company: "Hype Marketing & Product Services",
    role: "Founder",
    location: "Bangalore",
    headlineMetrics: "Social growth · Well-received courses",
    summary:
      "Built growth, lifecycle, and digital learning programs across Upraised, Programming Hub, Gradiant, and Acadecraft.",
    minorEvents: [
      {
        id: "hype-upraised-gradiant",
        badge: "DELIVERED · Growth",
        title:
          "Grew Upraised's reach and ran Gradiant's email campaigns",
        detail:
          "Planned content for Upraised's new offerings and stage-based emails for Gradiant.",
        meta: "Client Mandates",
      },
      {
        id: "hype-courses",
        badge: "LAUNCH · Learning",
        title:
          "Programming Hub earned high ratings; Acadecraft, high completion",
        detail:
          "Built and marketed digital coding courses and structured learning programs.",
        meta: "EdTech Clients",
      },
    ],
  },
  {
    id: "healthq",
    badge: "MAJOR · JOB",
    period: "May 2023 – Dec 2023",
    company: "HealthQ Rehab",
    role: "Head of Marketing",
    location: "Bangalore",
    headlineMetrics: "More organic traffic · Social and brand growth",
    summary:
      "Revamped SEO and content strategy while building targeted acquisition and messaging retention loops.",
    minorEvents: [
      {
        id: "healthq-retention",
        badge: "LAUNCH · Retention",
        title:
          "Launched WhatsApp, Telegram, and newsletter retention loops for patient communities",
        detail:
          "Paired organic search content with direct community messaging channels for patient retention.",
        meta: "HealthQ Rehab",
        href: "/work/healthq-rehab-marketing-setup",
      },
    ],
  },
  {
    id: "byjus",
    badge: "MAJOR · JOB",
    period: "Jun 2015 – Apr 2023",
    company: "Byju's",
    role: "Senior Product Manager",
    location: "Bangalore",
    headlineMetrics: "More qualified leads · Better conversion · New product lines",
    summary:
      "Led top-of-funnel masterclass qualification and cross-product learning experiences across Byju's Xcel, Tynker, Whitehat Jr., and Aakash-Byjus, after prototyping K-12 and Exam Prep modules from scratch.",
    minorEvents: [
      {
        id: "byjus-tynker-whj",
        badge: "LAUNCH · Tynker & WHJ",
        title:
          "Repackaged Tynker drove Whitehat Jr. upsells",
        detail:
          "Byju's-style videos lifted Tynker completion. Packaged as self-paced support for Whitehat Jr., it also brought new leads.",
        meta: "Tynker & Whitehat Jr.",
        href: "/work/tynker-app-redesign",
      },
      {
        id: "byjus-prototypes",
        badge: "SHIPPED · Prototypes",
        title:
          "Shipped prototypes across acquired products",
        detail:
          "Tested unified learning workflows and engagement mechanics across acquired product lines.",
        meta: "Cross-Product",
      },
      {
        id: "byjus-xcel-start",
        badge: "START · Byju's Xcel",
        title:
          "Xcel masterclasses became a source of qualified leads",
        detail:
          "Scaled fortnightly, sign-up-only live shows to a large audience.",
        meta: "Xcel Funnel",
        href: "/work/xcel-masterclasses",
      },
      {
        id: "uci-cert",
        badge: "CERTIFICATION · 2020",
        title:
          "Completed UC Irvine's project planning and risk specialization",
        detail:
          "Oct–Dec 2020: scope, charters, scheduling, budgeting and risk.",
        meta: "UC Irvine",
      },
      {
        id: "social-impact",
        badge: "IMPACT · Community",
        title:
          "Taught through The Open Door Foundation and Education for All",
        detail:
          "Taught at RTC Girls Home, Bangalore. Volunteered in Byju's drive to teach more children.",
        meta: "Social Impact",
      },
      {
        id: "byjus-social-studies",
        badge: "LAUNCH · New Modules",
        title:
          "Launched Social Studies product line & BTLA Science / Commerce modules",
        detail:
          "Prototyped and shipped interactive learning modules from scratch across core K-12 and exam prep lines.",
        meta: "BTLA & Exam Prep",
      },
    ],
  },
  {
    id: "mit-manipal",
    badge: "MAJOR · EDUCATION",
    period: "2011 – 2015",
    company: "Manipal Institute of Technology",
    role: "B.Tech in Computer Science Engineering",
    location: "Manipal",
    headlineMetrics: "B.Tech · Computer Science Engineering",
    summary:
      "Undergraduate engineering degree in computer science prior to joining Byju's in 2015.",
  },
];
