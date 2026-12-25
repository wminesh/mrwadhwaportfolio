import type { CaseStudy } from "./types";

export const waltzStudy: CaseStudy = {
  index: "LAB",
  slug: "waltz",
  liveUrl: "https://wminesh.github.io/Waltz/",
  liveLabel: "Visit Waltz",
  repoUrl: "https://github.com/wminesh/Waltz",
  category: "Product",
  tags: ["Personal Lab", "Local-First", "SQLite", "Next.js"],
  eyebrow: "Personal Lab · Local-First PM Workspace",
  title: "Waltz — Local-first PM Second Brain",
  hook: "Built a local-first workspace in Next.js, TypeScript, and SQLite linking projects, meetings, decisions, tasks, and stakeholders.",
  heroMetric: "6 Entities",
  heroMetricLabel: "Local SQLite graph",
  job: {
    company: "Personal Lab",
    role: "Creator & Builder",
    period: "Side Build · Local-First",
  },
  metrics: [
    { label: "Next.js + SQLite", scope: "Local-First" },
    { label: "6 Linked Entities", scope: "Wiki Links" },
    { label: "Zero Cloud Lock-In", scope: "JSON Portable" },
  ],
  beats: [
    {
      beat: "01 // SUMMARY",
      title: "One local database for daily PM context",
      status: "verified",
      tldr: "Built Waltz with Next.js, React, TypeScript, Tailwind CSS, and SQLite so projects, meetings, decisions, tasks, and stakeholders stay linked in one local view with zero cloud lock-in.",
      content:
        "PM context usually splits across separate notes, docs, and trackers. Waltz keeps every entity in one local SQLite database, opening into a Daily Command view with Quick Capture (Inbox Note, Meeting Notes, Structured JSON), 7-day snoozable Needs Attention blockers, Open Tasks, and Inbox Triage.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "PM context usually splits across separate notes, meeting docs, and task trackers. Waltz keeps every entity in one local SQLite database with zero cloud lock-in.",
            "The workspace opens into a Daily Command view combining Quick Capture (Inbox Note, Meeting Notes, Structured JSON), 7-day snoozable Needs Attention blockers, Open Tasks, and Inbox Triage.",
          ],
        },
        {
          type: "media-grid",
          heading: "Daily Command & Projects",
          columns: 2,
          items: [
            {
              src: "/tools/waltz/home-daily-command.png",
              alt: "Waltz Home view showing Daily Command and Inbox Triage",
              title: "Home — Daily Command & Inbox Triage",
              caption:
                "Quick Capture, 7-day snoozable Needs Attention blockers, Open Tasks, and Inbox Triage.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/waltz/projects.png",
              alt: "Waltz Projects view",
              title: "Projects",
              caption:
                "Active initiatives with linked decisions, meetings, and open tasks.",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
    {
      beat: "02 // THE FRICTION",
      title: "Scattered tools broke continuity between meetings and decisions",
      status: "verified",
      tldr: "Decisions made in meetings, quick-note action items, and stakeholder context lived in disconnected apps, making 1:1 prep a manual scavenger hunt.",
      content:
        "Without shared links between notes, tasks, and people, preparing for a 1:1 or checking why a decision was made meant piecing together fragments from memory.",
      blocks: [
        {
          type: "comparison",
          left: {
            badge: "BEFORE · FRAGMENTED",
            title: "Disconnected PM context",
            points: [
              "Decisions buried inside separate meeting docs.",
              "Quick-note action items detached from active projects.",
              "1:1 prep required manually searching across multiple apps.",
            ],
          },
          right: {
            badge: "AFTER · 6 LINKED ENTITIES",
            title: "One connected SQLite graph",
            points: [
              "Projects, Meetings, Decisions, Stakeholders, Captures, and Tasks share one schema.",
              "[[Wiki Links]] attach notes and decisions directly to people and initiatives.",
              "Every entity stays queryable locally without external sync.",
            ],
          },
        },
      ],
    },
    {
      beat: "03 // TRADE-OFF",
      title: "Linked local entities beat freeform cloud notes",
      status: "verified",
      tldr: "Chose a structured SQLite entity model with [[Wiki Links]] over freeform cloud note apps, trading cloud sync for instant speed, privacy, and JSON portability.",
      content:
        "Generic note apps make linking decisions back to stakeholders manual. A structured SQLite schema with [[Wiki Links]] attaches every meeting, decision, and task to its project automatically, while JSON export/import keeps data portable without a cloud backend.",
      blocks: [
        {
          type: "table",
          columns: ["Option", "Trade-Off", "Decision"],
          rows: [
            [
              "Freeform cloud note apps",
              "Easy to start, but decisions and stakeholder follow-ups drift out of sync",
              "Rejected",
            ],
            [
              "Local SQLite + [[Wiki Links]]",
              "No cloud sync, in exchange for instant speed, local privacy, and JSON export/import",
              "Shipped",
            ],
          ],
        },
        {
          type: "media-grid",
          heading: "Decisions Log & Meetings",
          columns: 2,
          items: [
            {
              src: "/tools/waltz/decisions-log.png",
              alt: "Waltz Decisions Log view",
              title: "Decisions Log",
              caption:
                "Shows Adopt WorkOS for SAML & SCIM (Proposed) and Use Interactive Checklist Over Video Tour (Accepted).",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/waltz/meetings.png",
              alt: "Waltz Meetings view",
              title: "Meetings",
              caption:
                "Meeting notes linked directly to decisions, action items, and attendees.",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
    {
      beat: "04 // OUTPUT & REPO",
      title: "One-click 1:1 prep and a traceable Knowledge Graph",
      status: "verified",
      tldr: "Opening any stakeholder's 1:1 Prep drawer surfaces open tasks, pending decisions, meeting blockers, and mentions in one click, backed by a live Knowledge Graph.",
      content:
        "Opening Sarah Chen's 1:1 Prep drawer pulls her open tasks, pending decisions (Adopt WorkOS for SAML & SCIM), recent blockers, and mentions automatically. The Knowledge Graph and Roadmap Matrix expose how initiatives (Self-Serve Onboarding v2, Enterprise SSO & Audit Logs) connect across stakeholders.",
      blocks: [
        {
          type: "media-grid",
          heading: "1:1 Prep, Knowledge Graph & Roadmap",
          columns: 2,
          items: [
            {
              src: "/tools/waltz/stakeholders-1on1-prep.png",
              alt: "Waltz 1:1 Prep drawer for Sarah Chen",
              title: "1:1 Prep — Sarah Chen",
              caption:
                "Open tasks, pending decisions, recent meeting blockers, and mentions in one drawer.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/waltz/knowledge-graph.png",
              alt: "Waltz Knowledge Graph showing linked entities",
              title: "Knowledge Graph",
              caption:
                "Connected nodes across Self-Serve Onboarding v2, Enterprise SSO & Audit Logs, Billing Usage Metering, and stakeholders.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/waltz/roadmap-matrix.png",
              alt: "Waltz Roadmap Matrix view",
              title: "Roadmap Matrix",
              caption: "Cross-project timeline and initiative status matrix.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/waltz/stakeholders-list.png",
              alt: "Waltz Stakeholders list view",
              title: "Stakeholders",
              caption:
                "People directory tracking linked projects, tasks, and recent mentions.",
              width: 1280,
              height: 800,
            },
          ],
        },
        {
          type: "link-card",
          badge: "LIVE DEMO",
          title: "Launch Waltz",
          summary:
            "Try the interactive local-first PM workspace in your browser, or inspect the source on GitHub.",
          href: "https://wminesh.github.io/Waltz/",
          ctaLabel: "Launch Live",
        },
      ],
    },
  ],
  evidenceGaps: [],
};
