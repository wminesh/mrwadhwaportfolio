import type { CaseStudy } from "./types";

export const sherpaStudy: CaseStudy = {
  index: "LAB",
  slug: "sherpa",
  category: "Product",
  tags: ["Personal Lab", "Multi-Agent", "Python", "Tailwind CSS"],
  eyebrow: "Personal Lab · Job Application System",
  title: "Sherpa — Evidence-Led Job Application Support",
  hook: "Gated multi-agent workflow and review dashboard that scores PM roles against one canonical profile and builds tailored 2-page PDFs for human approval.",
  heroMetric: "81 Scored",
  heroMetricLabel: "46 tailored PDFs",
  job: {
    company: "Personal Lab",
    role: "Creator & Builder",
    period: "Side Build · Multi-Agent Workflow",
  },
  metrics: [
    { label: "81 Roles Scored", scope: "281 discovered" },
    { label: "46 Tailored PDFs", scope: "26 applied" },
    { label: "10-Gate Audit", scope: "Zero fabrication" },
  ],
  beats: [
    {
      beat: "01 // SUMMARY",
      title: "Audited, tailored applications from one canonical profile",
      status: "verified",
      tldr: "Built Sherpa with Python, Chrome headless PDF rendering, and Tailwind CSS to evaluate PM roles against canonical_master_profile.md—scoring 81 roles and building 46 tailored 2-page PDFs for human approval.",
      content:
        "I built Sherpa to automate job discovery, requirement mapping, resume tailoring, and outreach drafting around a single source-of-truth profile (canonical_master_profile.md). Across 88 scanned alert emails and 281 discovered LinkedIn roles, the system evaluated 81 positions and generated 46 tailored PDF resumes while keeping final submission strictly human-approved.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Sherpa automates job discovery, requirement mapping, resume tailoring, and outreach drafting around one source-of-truth file (canonical_master_profile.md).",
            "Across 88 scanned alert emails and 281 discovered LinkedIn roles, it scored 81 positions and generated 46 tailored 2-page PDF resumes while keeping final submission human-approved.",
          ],
        },
        {
          type: "media-grid",
          heading: "Sherpa Inbox — Quick Fit View",
          columns: 2,
          items: [
            {
              src: "/tools/sherpa/quick-fit-inbox.png",
              alt: "Sherpa Inbox Quick Fit view showing To Review, Applied, Positioning Angle, Key Strengths with profile line citations, and human-in-the-loop actions",
              title: "Quick Fit Review Inbox",
              caption:
                "Master-detail layout with To Review (20), Applied (26), Positioning Angle, Key Strengths with profile citations, Gaps & Watchouts, and Approve/Mark Applied/Hold/Skip controls.",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
    {
      beat: "02 // THE FRICTION",
      title: "Tailoring resumes at scale broke down against accuracy",
      status: "verified",
      tldr: "Customizing resumes for dozens of PM job descriptions took hours, while generic AI rewriting risked inventing metrics or overstating career facts.",
      content:
        "Evaluating dozens of Product Manager job descriptions and customizing resumes manually took hours, yet generic AI rewriting risked inventing metrics or overstating experience. Without strict traceability to verified career facts, moving faster meant risking inaccurate claims in applications.",
      blocks: [
        {
          type: "comparison",
          left: {
            badge: "BEFORE · MANUAL OR UNVERIFIED",
            title: "Slow triage or fabricated claims",
            points: [
              "Hours spent triaging alert emails and editing resumes ad hoc.",
              "Generic AI rewrites risked inventing metrics or overstating scope.",
              "No line-level link back to verified career facts.",
            ],
          },
          right: {
            badge: "AFTER · 4-STAGE GATED FLOW",
            title: "Line-cited tailoring before review",
            points: [
              "Discovery & Screening -> Full JD Retrieval -> Line-Cited Fit Mapping.",
              "Every tailored bullet traces back to canonical_master_profile.md.",
              "Tailored PDF, audit report, and outreach draft land in one review inbox.",
            ],
          },
        },
      ],
    },
    {
      beat: "03 // TRADE-OFF",
      title: "10-gate pipeline with human approval over auto-apply",
      status: "verified",
      tldr: "Chose a 10-gate pipeline with independent fact-check and editorial audit subagents over one-click auto-apply, ensuring every bullet cites exact lines in the master profile.",
      content:
        "I chose a 10-gate pipeline backed by independent fact-check and editorial audit subagents rather than end-to-end auto-submission. Trading away hands-free applying ensured every tailored resume bullet and requirement match cites exact lines in the master profile before reaching the review dashboard.",
      blocks: [
        {
          type: "table",
          columns: ["Option", "Trade-Off", "Decision"],
          rows: [
            [
              "One-click auto-apply",
              "Zero manual review, but risks unverified claims and generic positioning",
              "Rejected",
            ],
            [
              "10-gate pipeline + fact-check audit",
              "Requires human Approve/Mark Applied step, in exchange for zero fabrication and line-cited evidence",
              "Shipped",
            ],
          ],
        },
        {
          type: "media-grid",
          heading: "Audit Details & Line-Cited Evidence",
          columns: 2,
          items: [
            {
              src: "/tools/sherpa/audit-details-evidence.png",
              alt: "Sherpa Audit Details tab showing Direct, Adjacent, and Gap requirement classifications with canonical_master_profile.md line references",
              title: "Audit Details Evidence",
              caption:
                "Direct, Adjacent, and Gap requirement classifications mapped to exact canonical_master_profile.md line references.",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
    {
      beat: "04 // OUTPUT",
      title: "81 roles scored, 46 tailored resumes, and 26 tracked",
      status: "verified",
      tldr: "From 281 discovered roles (267 passing screening), Sherpa scored 81 positions (6 high priority, 39 consider, 8 hold, 28 not suitable), built 46 tailored PDFs, and tracks 26 applied.",
      content:
        "The dashboard consolidates fit scores, tailored resume previews, full job descriptions, outreach drafts, and audit reports in one place. From 281 discovered roles (267 passing initial screening), 81 have been scored (6 high priority, 39 consider, 8 hold, 28 not suitable) and 26 tracked as applied.",
      blocks: [
        {
          type: "math",
          heading: "Pipeline Funnel (Verified Counts)",
          lines: [
            { key: "Alert emails scanned", value: "88" },
            { key: "LinkedIn roles discovered", value: "281 (267 passed screening)" },
            {
              key: "Roles scored",
              value: "81",
              note: "6 High Priority · 39 Consider · 8 Hold · 28 Not Suitable",
            },
            { key: "Tailored 2-page PDFs built", value: "46" },
            { key: "Applications tracked as Applied", value: "26", highlight: true },
          ],
        },
        {
          type: "media-grid",
          heading: "Applied Tracker View",
          columns: 2,
          items: [
            {
              src: "/tools/sherpa/applied-tracker-nutanix.png",
              alt: "Sherpa Applied tracker view showing Applied (26) filter pill, Nutanix 90/100 fit score, and requirement evidence cards",
              title: "Applied Tracker (Nutanix · 90/100)",
              caption:
                "Applied (26) filter pill with priority badges (High, Applied), fit score (90/100), and requirement evidence cards.",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
  ],
  evidenceGaps: [],
};
