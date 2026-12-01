import type { CaseStudy } from "./types";

export const tynkerAppRedesignStudy: CaseStudy = {
  index: "05",
  slug: "tynker-app-redesign",
  category: "Product",
  tags: ["Product", "Curriculum Localization", "Whitehat Jr. Upsell"],
  eyebrow: "Byju's · Tynker · Senior PM · 2022–2023",
  title: "10% WHJr upsell, 5% Tynker completion lift",
  hook: "Localized US Tynker modules with Byju's videos and quizzes, lifting completion 5% and unlocking a 10% WHJr upsell.",
  heroMetric: "10%",
  heroMetricLabel: "Whitehat Jr. upsell rate",
  job: {
    company: "Byju's · Tynker & Whitehat Jr.",
    role: "Senior Product Manager",
    period: "Jul 2020 – Apr 2023 · Bangalore",
  },
  metrics: [
    { label: "10% WHJr Upsell", scope: "2022–2023 · SALES" },
    { label: "+5% Completion", scope: "TYNKER VIDEO" },
    { label: "10,000+ Leads", scope: "HOOKS & ADS" },
  ],
  tldrBeats: [
    {
      beat: "01 // PROBLEM",
      title: "Live 1:1 classes stalled price-sensitive coding leads",
      status: "verified",
      content:
        "Whitehat Jr. sales reps lost coding leads to a price and commitment barrier on teacher-led 1:1 classes, while US-built Tynker modules lacked Indian localization.",
      tldr: "Whitehat Jr. sales reps lost coding leads to a price and commitment barrier on teacher-led 1:1 classes, while US-built Tynker modules lacked Indian localization and video scaffolding.",
    },
    {
      beat: "02 // DECISION",
      title: "Localized Tynker with videos and slotted it into WHJr",
      status: "verified",
      content:
        "Added Byju's-style teaching videos and quizzes to Tynker, packaged it as self-paced scaffolding for WHJr, and launched free hooks.",
      tldr: "Added Byju's-style teaching videos and quizzes to Tynker learning journeys, packaged localized modules as self-paced scaffolding for Whitehat Jr., and fed the funnel with Byju's Coding Cup and Minecraft Xcel Masterclass.",
    },
    {
      beat: "03 // OUTCOME",
      title: "10% WHJr upsell, 5% completion lift, 10,000+ leads",
      status: "verified",
      content:
        "10% Whitehat Jr. upsell rate, +5% Tynker course completion, 10,000+ leads, and up to 70,000 Minecraft Xcel Masterclass views.",
      tldr: "Lifted Tynker course completion by 5% via added videos, unlocked a 10% Whitehat Jr. upsell rate using Tynker as scaffolding (2022–2023; sample withheld), and generated 10,000+ leads plus up to 70,000 Minecraft Masterclass views.",
    },
    {
      beat: "04 // TAKEAWAY",
      title: "Validate sales conversion before heavy video production",
      status: "verified",
      content:
        "Test sales-kit demos on a small rep cohort before producing new video modules, and link free hooks directly to the self-paced demo.",
      tldr: "Next time: validate sales-kit demos on a small rep cohort before producing full video/quiz modules, and bridge free hooks like Coding Cup directly to the paid Tynker demo.",
    },
  ],
  beats: [
    {
      beat: "01 // BEFORE-STATE & STAKES",
      title: "Live 1:1 classes stalled price-sensitive coding leads",
      status: "verified",
      tldr: "Whitehat Jr. reps had no self-paced product to demo before asking families to commit to 1:1 pricing.",
      content:
        "After Byju's $200M acquisition of Tynker in 2021 (Bloomberg), Whitehat Jr. sales reps were still losing coding leads to a price and commitment barrier on teacher-led 1:1 classes.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Families wanted to see how coding instruction worked before committing to live 1:1 pricing. Whitehat Jr. had no self-paced trial or lower-commitment entry tier.",
            "Tynker already had modular, self-paced courses where students could finish lessons independently. Its US-built curriculum was not adapted for Indian K-12 learners or packaged for Whitehat Jr.'s sales flow, and adding video-led guidance inside Tynker learning journeys was untested.",
          ],
        },
        {
          type: "list",
          heading: "Starting Assumptions",
          items: [
            {
              label: "Self-paced sales demo",
              text: "Sales reps could convert price-sensitive Whitehat Jr. leads if given a lower-commitment, self-paced product to demo upfront.",
            },
            {
              label: "Localized video scaffolding",
              text: "Indian K-12 students would complete US-built Tynker modules at higher rates if wrapped in Byju's-style teaching videos and quizzes.",
            },
          ],
        },
      ],
    },
    {
      beat: "02 // WHY IT WAS HARD",
      title: "Two mismatched curricula and zero self-paced demo flow",
      status: "verified",
      tldr: "Whitehat Jr. ran live 1:1 only; Tynker ran self-paced US modules with no local context.",
      content:
        "Whitehat Jr. prospects only saw live teacher sessions, while US Tynker modules lacked Indian syllabus alignment and video scaffolding.",
      blocks: [
        {
          type: "comparison",
          left: {
            badge: "BEFORE · 1:1 ONLY",
            title: "Teacher-led Whitehat Jr. pitch",
            points: [
              "High upfront price and schedule commitment on live 1:1 classes.",
              "No self-paced product for sales reps to demo on discovery calls.",
              "US Tynker modules stood separate from Whitehat Jr. study plans.",
            ],
          },
          right: {
            badge: "NEEDED · SCAFFOLDED BUNDLE",
            title: "Self-paced Tynker inside WHJr",
            points: [
              "Modular Tynker courses slotted directly alongside WHJr lessons.",
              "Byju's-style teaching videos and quizzes added to Tynker journeys.",
              "Lower-cost bundle plus free hooks to feed top-of-funnel leads.",
            ],
          },
        },
      ],
    },
    {
      beat: "03 // REJECTED FIX & TRADE-OFF",
      title: "Why we neither pitched 1:1 alone nor sold US Tynker as-is",
      status: "verified",
      tldr: "Selling US Tynker out of the box missed local context; pitching 1:1 alone kept the price barrier.",
      content:
        "We rejected both pitching 1:1 classes in isolation and selling Tynker's US catalog without curriculum localization.",
      blocks: [
        {
          type: "table",
          columns: ["Option", "What It Looked Like", "Why Rejected", "Shipped Call"],
          rows: [
            [
              "1:1 Only",
              "Keep pitching teacher-led Whitehat Jr. packages",
              "Price-sensitive leads dropped off without a lower-cost demo",
              "Added Tynker as a self-paced scaffolding bundle.",
            ],
            [
              "US Tynker As-Is",
              "Bundle unedited US Tynker modules into sales",
              "Misaligned with Indian K-12 learners and WHJr study plans",
              "Audited study plans and appended Byju's-style videos and quizzes.",
            ],
          ],
        },
      ],
    },
    {
      beat: "04 // PRODUCT DECISION",
      title: "Slotted localized Tynker into WHJr and paired it with free hooks",
      status: "verified",
      tldr: "Added Byju's videos and quizzes to Tynker, packaged a WHJr sales kit, and launched two free coding hooks.",
      content:
        "Because Tynker was already modular, we modified Whitehat Jr. study plans so Tynker lessons slotted in cleanly, then appended Byju's-style videos and quizzes.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "For Tynker itself, adding teaching videos directly into the learning journeys gave students clearer instruction between coding exercises. For Whitehat Jr., packaging those localized modules into a lower-cost bundle with a sales enablement kit gave reps a demoable, self-paced scaffolding to pitch alongside 1:1 classes.",
          ],
        },
        {
          type: "list",
          heading: "Top-of-Funnel Free-to-Paid Hooks",
          items: [
            {
              label: "Byju's Coding Cup (Marketing Lead)",
              text: "A FIFA World Cup 2022 virtual soccer coding contest built to pull students in through global sports appeal.",
            },
            {
              label: "Minecraft Xcel Masterclass (Content Lead)",
              text: "A live Xcel Masterclass session using Minecraft as the hook to draw students into coding and generate leads.",
            },
          ],
        },
        {
          type: "link-card",
          badge: "RELATED CASE STUDY",
          title: "Byju's Xcel Live Masterclasses",
          summary:
            "See how the fortnightly Xcel live broadcast funnel generated 250,000+ unique sales-qualified leads across K-12.",
          href: "/work/xcel-masterclasses",
          ctaLabel: "Read Xcel case study",
        },
      ],
    },
    {
      beat: "05 // MEASURED OUTCOME",
      title: "5% Tynker completion lift, 10% WHJr upsell, and 10,000+ leads",
      status: "verified",
      tldr: "Videos lifted Tynker completion 5%, the Tynker scaffolding drove a 10% WHJr upsell, and hooks added 10,000+ leads.",
      content:
        "Adding videos to Tynker learning journeys increased course completion by 5%, while using Tynker as scaffolding for Whitehat Jr. unlocked a 10% upsell rate (2022–2023 internal sales figures).",
      blocks: [
        {
          type: "math",
          heading: "Verified Outcomes (2022–2023)",
          lines: [
            {
              key: "Whitehat Jr. upsell rate",
              value: "10%",
              note: "Using Tynker as self-paced scaffolding; prior baseline untracked, exact sample withheld",
              highlight: true,
            },
            {
              key: "Tynker course completion",
              value: "+5%",
              note: "Driven by adding Byju's-style teaching videos to Tynker learning journeys",
              highlight: true,
            },
            {
              key: "Performance campaign leads",
              value: "10,000+",
              note: "Internal campaign analytics across 2022–2023",
            },
            {
              key: "Minecraft Xcel Masterclass",
              value: "Up to 70,000 views",
              note: "Compared to 20,000 average views on standard promotional videos",
            },
            {
              key: "Supporting blog reach",
              value: "5,000+ views / post",
              note: "Internal content analytics",
            },
          ],
        },
      ],
    },
    {
      beat: "06 // REFLECTION",
      title: "Prove upsell conversion before heavy video production",
      status: "verified",
      tldr: "Localization and video production ran ahead of live sales testing, and Coding Cup creative limits blunted direct conversion.",
      content:
        "Two execution gaps stood out in hindsight: upfront production volume before live sales validation, and partner constraints on the Coding Cup creative.",
      blocks: [
        {
          type: "list",
          heading: "What Failed or Cost Extra Effort",
          items: [
            {
              label: "Heavy upfront localization",
              text: "Auditing study plans, modifying WHJr courses, and producing Byju's-style videos and quizzes took major effort before we tested conversion on live sales calls.",
            },
            {
              label: "Coding Cup creative constraints",
              text: "Partner and campaign rules restricted how directly the FIFA-themed contest creative could bridge players into the paid Tynker offer.",
            },
          ],
        },
        {
          type: "timeline",
          heading: "Now / Next / Later",
          steps: [
            {
              window: "NOW",
              title: "Validate sales-kit demos on a small rep cohort",
              detail:
                "Test demo flows and bundle messaging with a small sales group before producing new video or quiz modules.",
            },
            {
              window: "NEXT",
              title: "Link free hooks straight to the self-paced demo",
              detail:
                "Bridge top-of-funnel events like the Minecraft Xcel Masterclass directly into the Tynker trial flow.",
            },
            {
              window: "LATER",
              title: "Track cohort baseline-to-upsell by module",
              detail:
                "Instrument baseline and post-bundle conversion per cohort so each localized module's lift is isolated.",
            },
          ],
        },
      ],
    },
  ],
  evidenceGaps: [
    "Exact Whitehat Jr. upsell sample size and pre-bundle baseline conversion rate (withheld)",
    "Baseline Tynker course completion rate prior to the +5% video lift",
  ],
};
