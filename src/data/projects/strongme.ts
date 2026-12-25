import type { CaseStudy } from "./types";

export const strongMeStudy: CaseStudy = {
  index: "LAB",
  slug: "strongme",
  category: "Product",
  tags: ["Personal Lab", "Local-First", "PWA", "React 19", "Supabase"],
  eyebrow: "Personal Lab · Local-First Workout PWA",
  title: "StrongMe (Iron & Signal)",
  hook: "Mobile-first, local-first PWA for pre-gym body-part recovery planning, mid-set logging, and optional Supabase cloud sync.",
  heroMetric: "332 Exercises",
  heroMetricLabel: "14 muscle regions",
  job: {
    company: "Personal Lab",
    role: "Creator & Builder",
    period: "Side Build · Hosted PWA",
  },
  metrics: [
    { label: "React 19 + Vite 6", scope: "Local-First PWA" },
    { label: "14 Muscle Regions", scope: "Body Map" },
    { label: "332 Exercises", scope: "Optional Supabase Sync" },
  ],
  beats: [
    {
      beat: "01 // SUMMARY",
      title: "Body-part planning and mid-set logging in one PWA",
      status: "verified",
      tldr: "Built StrongMe (Iron & Signal) with React 19, TypeScript, Vite 6, Tailwind CSS v4, and Supabase to plan which body parts to train before entering the gym and log sets on the floor with zero sign-in required.",
      content:
        "StrongMe is a mobile-first, local-first strength-training PWA. Its interactive Body Map drives pre-gym planning across 14 muscle regions, while optional Supabase cloud sync and hosting let the app be shared with more users.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "StrongMe (Iron & Signal) is built with React 19, TypeScript, Vite 6, Tailwind CSS v4, and Supabase so pre-gym planning and mid-set logging happen in one fast mobile flow.",
            "Workout Home surfaces Body Map & Smart Coach, Start Workout, an activity calendar, saved routines, and the Local sync status.",
          ],
        },
        {
          type: "media-grid",
          heading: "Workout Home (Dark & Light)",
          columns: 2,
          items: [
            {
              src: "/tools/strongme/workout-home.png",
              alt: "StrongMe Workout Home showing Body Map & Smart Coach, Start Workout, and Local sync status",
              title: "Workout Home",
              caption:
                "Body Map & Smart Coach, Start Workout, activity calendar, saved routines, and Local sync status.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/strongme/workout-home-light.png",
              alt: "StrongMe Workout Home in light mode",
              title: "Workout Home (Light Mode)",
              caption: "Full light-theme support across home, routines, and logs.",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
    {
      beat: "02 // THE FRICTION",
      title: "Pre-gym recovery planning and floor logging lived apart",
      status: "verified",
      tldr: "Figuring out which muscle groups were recovered before entering the gym and tracking sets mid-workout felt fragmented without one fast, local-first flow.",
      content:
        "A major part of my pre-gym routine was checking which muscle groups were recovered and ready to train before walking onto the floor. Without one local-first tool connecting that planning step to live set logging, preparing and tracking sessions felt slow.",
      blocks: [
        {
          type: "media-grid",
          heading: "Body Map Planning -> Active Session",
          columns: 2,
          items: [
            {
              src: "/tools/strongme/body-map-coach.png",
              alt: "StrongMe Body Map & Coach showing 14 muscle recovery states",
              title: "Body Map & Coach",
              caption:
                "14 muscle recovery states and split suggestions before picking a routine.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/strongme/active-workout.png",
              alt: "StrongMe Active Workout view with warm-up drills, set logging, and rest timer",
              title: "Active Workout",
              caption:
                "Warm-up drills, live set logging, and built-in rest timer on the gym floor.",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
    {
      beat: "03 // TRADE-OFF",
      title: "Local-first storage by default with optional Supabase sync",
      status: "verified",
      tldr: "Built on localStorage so planning, routines, and history work immediately without an account, then layered optional Supabase auth and manual cloud sync for multi-user sharing.",
      content:
        "I built the app on localStorage so body-part planning, routines, and workout history work immediately without an account. To make it shareable with more users, I added optional Supabase authentication, manual cloud sync, and hosting rather than gating the app behind a login wall.",
      blocks: [
        {
          type: "table",
          columns: ["Option", "Trade-Off", "Decision"],
          rows: [
            [
              "Login-required backend",
              "Clean multi-device sync, but blocks first-time gym-floor use behind a sign-up wall",
              "Rejected",
            ],
            [
              "localStorage default + optional Supabase sync",
              "Requires explicit sync toggle when switching devices, in exchange for zero sign-in friction",
              "Shipped",
            ],
          ],
        },
        {
          type: "media-grid",
          heading: "Optional Cloud Sync",
          columns: 2,
          items: [
            {
              src: "/tools/strongme/profile-sync.png",
              alt: "StrongMe Profile tab showing optional Supabase cloud sync settings",
              title: "Profile & Cloud Sync",
              caption:
                "Optional Supabase authentication and manual cloud sync without blocking local use.",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
    {
      beat: "04 // OUTPUT",
      title: "332 exercises, mini-bar session control, and workout history",
      status: "verified",
      tldr: "Body-part recovery planning, routine selection, 332 built-in exercises, and a minimized active mini-bar now live in one hosted PWA.",
      content:
        "From Workout Home, the Body Map shows recovery across 14 muscle regions and suggests splits so you can pick or customize a routine before training, then log sets or minimize the session to a mini-bar. It works out of the box with 332 built-in exercises and syncs across sessions whenever a user enables Supabase.",
      blocks: [
        {
          type: "media-grid",
          heading: "Core Flows & Exercise Library",
          columns: 2,
          items: [
            {
              src: "/tools/strongme/mini-bar.png",
              alt: "StrongMe minimized active workout mini-bar",
              title: "Minimized Active Mini-Bar",
              caption:
                "Keep the live session timer accessible while browsing routines or exercises.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/strongme/history.png",
              alt: "StrongMe History tab showing completed workouts",
              title: "History Tab",
              caption: "Completed sessions, volume, and workout logs.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/strongme/exercises.png",
              alt: "StrongMe Exercises tab with 332 built-in exercises",
              title: "Exercises (332 Built-In)",
              caption:
                "Searchable 332-exercise catalog mapped to target muscle groups.",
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
