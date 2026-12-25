export interface PersonalToolScreenshot {
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

export interface PersonalTool {
  slug: string;
  eyebrow: string;
  title: string;
  tagline: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  briefHref?: string;
  screenshots: PersonalToolScreenshot[];
}

export const PERSONAL_TOOLS: PersonalTool[] = [
  {
    slug: "waltz",
    eyebrow: "LOCAL-FIRST PM WORKSPACE",
    title: "Waltz",
    tagline:
      "Local-first PM second brain linking projects, meetings, decisions, tasks, and stakeholders in SQLite.",
    stack: ["Next.js", "React", "TypeScript", "SQLite"],
    repoUrl: "https://github.com/wminesh/Waltz",
    liveUrl: "https://wminesh.github.io/Waltz/",
    briefHref: "/work/waltz",
    screenshots: [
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
      {
        src: "/tools/waltz/roadmap-matrix.png",
        alt: "Waltz Roadmap Matrix view",
        title: "Roadmap Matrix",
        caption:
          "Cross-project timeline and initiative status matrix.",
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
      {
        src: "/tools/waltz/stakeholders-1on1-prep.png",
        alt: "Waltz 1:1 Prep drawer for Sarah Chen",
        title: "1:1 Prep Drawer",
        caption:
          "One-click 1:1 prep pulling open tasks, pending decisions, meeting blockers, and mentions.",
        width: 1280,
        height: 800,
      },
      {
        src: "/tools/waltz/knowledge-graph.png",
        alt: "Waltz Knowledge Graph showing linked entities",
        title: "Knowledge Graph",
        caption:
          "Interactive graph tracing links across projects, decisions, and stakeholders.",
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
      {
        src: "/tools/waltz/decisions-log.png",
        alt: "Waltz Decisions Log view",
        title: "Decisions Log",
        caption:
          "Traceable decision history with status, rationale, and [[Wiki Links]].",
        width: 1280,
        height: 800,
      },
    ],
  },
];
