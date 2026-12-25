export * from "./projects";
export * from "./timeline";

export interface AboutMeRow {
  id: string;
  tone: "dim" | "bright";
  direction: -1 | 1;
  initialOffsetPct: number;
  words: string[];
}

export interface AboutMeData {
  label: string;
  rows: AboutMeRow[];
  resolvedIntro: string;
  card: {
    heading: string;
    bio: string[];
    facts: { label: string; value: string }[];
  };
}

export const SITE_META = {
  name: "Minesh Wadhwa",
  wordmark: "MINESH WADHWA",
  role: "Senior Product Manager",
  location: "Bangalore, India",
  email: "w.minesh@gmail.com",
  phone: "+91 9035 199 024",
  heroEyebrow:
    "human equivalent of a feedback form for fixing friction.",
  heroHeadline: "Minesh Wadhwa",
  heroHook:
    "Design eye with a builder's bias. Friend first.",
};

export const ABOUT_ME_DATA: AboutMeData = {
  label: "About Me",
  rows: [
    {
      id: "row-strategy",
      tone: "dim",
      direction: -1,
      initialOffsetPct: -12,
      words: ["product", "strategy", "roadmaps", "discovery"],
    },
    {
      id: "row-systems",
      tone: "dim",
      direction: 1,
      initialOffsetPct: -28,
      words: ["systems", "telemetry", "pipelines", "scale"],
    },
    {
      id: "row-friction",
      tone: "bright",
      direction: -1,
      initialOffsetPct: -18,
      words: ["friction", "feedback", "users", "outcomes"],
    },
    {
      id: "row-craft",
      tone: "dim",
      direction: 1,
      initialOffsetPct: -32,
      words: ["engineering", "design", "experiences", "craft"],
    },
    {
      id: "row-reliability",
      tone: "dim",
      direction: -1,
      initialOffsetPct: -14,
      words: ["reliability", "growth", "experiments", "velocity"],
    },
  ],
  resolvedIntro: "Minesh Wadhwa",
  card: {
    heading: "Senior Product Manager. Builder at heart.",
    bio: [
      "I'm a product thinker, curious experimenter and lifelong learner, drawn to understanding what makes things work.",
      "At work, I build technology products that improve business outcomes. Outside it, I experiment with gardening and cooking, seek unfamiliar experiences, and enjoy lively conversations, spontaneous discoveries, and shared laughter. Talk to me if life interests you.",
    ],
    facts: [
      { label: "ROLE", value: "Senior Product Manager" },
      { label: "FOCUS", value: "Reliability, AI Ops & Growth" },
      { label: "LOCATION", value: "Bangalore, India" },
      { label: "CURRENT", value: "Lowe's India" },
    ],
  },
};

export const DESIGN_TOKENS = [
  { name: "Canvas", token: "--bg-canvas", hex: "#090A0C", role: "Primary background" },
  { name: "Surface", token: "--bg-surface", hex: "#111318", role: "Elevated cards & strips" },
  { name: "Surface Hover", token: "--bg-surface-hover", hex: "#171A21", role: "Interactive states" },
  { name: "Hairline", token: "--border-hairline", hex: "#232730", role: "1px structural grid" },
  { name: "Ink Primary", token: "--ink-primary", hex: "#F4F3EE", role: "Headlines & figures" },
  { name: "Ink Secondary", token: "--ink-secondary", hex: "#9CA3AF", role: "Body copy" },
  { name: "Ink Muted", token: "--ink-muted", hex: "#5E6673", role: "Indices & scope tags" },
  { name: "Signal Copper", token: "--accent-signal", hex: "#FF5C28", role: "Primary CTA & metrics" },
];
