import type { CaseStudy } from "./types";

export const storeSetupProcurementStudy: CaseStudy = {
  index: "01",
  slug: "store-setup-procurement",
  category: "Enterprise Ops",
  tags: ["Enterprise Ops", "Store-Type Templates", "Hardware Planning"],
  eyebrow: "Lowe's India · Senior PM · 2024–Present",
  title: "20% faster store-setup procurement cycles",
  hook: "Replaced manual spreadsheet planning with standardized store-type templates, senior-engineer overrides, and Excel compatibility.",
  heroMetric: "-20%",
  heroMetricLabel: "Procurement cycle time",
  job: {
    company: "Lowe's India",
    role: "Senior Product Manager",
    period: "Sep 2024 – Present · Bangalore",
  },
  metrics: [
    { label: "-20% Cycle Time", scope: "PILOT ROLLOUTS" },
    { label: "Store-Type Templates", scope: "POWER & NETWORK" },
    { label: "Excel Compatible" },
  ],
  tldrBeats: [
    {
      beat: "01 // SPREADSHEET REWORK",
      title: "Planning every store from scratch delayed procurement",
      status: "verified",
      content:
        "Engineers built equipment lists from spreadsheets or memory for each store, creating errors, rework, and approval delays.",
      tldr: "Engineers manually built store-setup equipment lists from spreadsheets or memory, causing errors, rework, and back-and-forth approval delays before procurement could start.",
    },
    {
      beat: "02 // TEMPLATES + OVERRIDES",
      title: "Standardized store templates with senior-engineer overrides",
      status: "verified",
      content:
        "Paired standardized store-type templates across power, network, and related categories with senior-engineer overrides and Excel compatibility.",
      tldr: "Built an internal hardware-planning product (discovery to launch) pairing standardized store-type templates across power, network, and related categories with senior-engineer overrides and Excel compatibility.",
    },
    {
      beat: "03 // PILOT OUTCOME (-20%)",
      title: "20% faster procurement cycles across pilot rollouts",
      status: "verified",
      content:
        "Engineers selected a store type, reviewed predetermined hardware, and validated the build in one flow, cutting procurement cycles 20% in pilots.",
      tldr: "Engineers selected a store type, reviewed predetermined hardware, and validated the plan in one interface, cutting store-setup procurement cycles by 20% across pilot rollouts (baseline figures and screens withheld, confidential).",
    },
  ],
  beats: [
    {
      beat: "01 // ONE-FLOW PLANNING",
      title: "One flow turns store type into a validated procurement plan",
      status: "verified",
      content:
        "An internal hardware-planning product that lets engineers build and validate store-setup equipment lists from standardized store-type templates.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "I led product management from discovery to launch: mapping existing operational methods, defining the interface for creating and validating builds, and running deployment through launch.",
            "Instead of assembling equipment lists cell by cell, engineers select a store type, review predetermined hardware across power, network, and related categories, and validate the build before handing it to procurement.",
          ],
        },
        {
          type: "timeline",
          heading: "Planning & Validation Flow",
          steps: [
            {
              window: "STEP 01",
              title: "Select store type",
              detail:
                "Pick the target store format to load its baseline equipment template.",
            },
            {
              window: "STEP 02",
              title: "Review category hardware",
              detail:
                "Inspect connected hardware sets across power, network, and related categories.",
            },
            {
              window: "STEP 03",
              title: "Validate build & override",
              detail:
                "Run automated build validation; senior engineers adjust for store-specific exceptions.",
            },
            {
              window: "STEP 04",
              title: "Hand off to procurement",
              detail:
                "Export an Excel-compatible, validated equipment list ready for purchasing.",
            },
          ],
        },
      ],
    },
    {
      beat: "02 // SPREADSHEET BOTTLENECK",
      title: "Planning every store from scratch delayed procurement",
      status: "verified",
      content:
        "Engineers manually figured out equipment lists from spreadsheets or memory, planning every store type from scratch instead of reusing standard hardware templates.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Every new store build started from a blank or copied spreadsheet. Missing components, mismatched specs, and manual reviews triggered rework and back-and-forth approval delays across teams before procurement could even begin.",
          ],
        },
        {
          type: "comparison",
          left: {
            badge: "BEFORE · MANUAL SPREADSHEETS",
            title: "Built from memory per store",
            points: [
              "Equipment lists assembled from spreadsheets or memory.",
              "Manual errors and spec mismatches triggered rework.",
              "Back-and-forth team approvals delayed procurement start.",
            ],
          },
          right: {
            badge: "AFTER · STANDARD TEMPLATES",
            title: "Validated in one flow",
            points: [
              "Select a store-type template with connected hardware sets.",
              "Validate equipment lists in one interface before handoff.",
              "Procurement starts without repeated approval loops.",
            ],
          },
        },
      ],
    },
    {
      beat: "03 // OVERRIDES + EXCEL",
      title: "Controlled flexibility and Excel compatibility beat rigid lock-in",
      status: "verified",
      content:
        "We paired standardized store-type templates with senior-engineer overrides and Excel compatibility instead of locking teams into rigid rules or replacing Excel outright.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Two design traps threatened adoption: locking engineers into rigid templates that could not handle store-specific site exceptions, or replacing their existing Excel templates outright and breaking how teams already worked.",
            "Standard templates gave teams a reliable default across power, network, and related categories, while senior-engineer overrides handled real-world store exceptions and Excel compatibility kept existing workflows intact.",
          ],
        },
        {
          type: "table",
          columns: ["Option", "Behavior", "Why Rejected / Chosen"],
          rows: [
            [
              "Rigid templates only",
              "Lock all stores to fixed hardware lists",
              "Rejected: blocked senior engineers from handling store-specific site exceptions.",
            ],
            [
              "Replace Excel outright",
              "Force teams off existing Excel templates immediately",
              "Rejected: disrupted established engineering workflows and risked low adoption.",
            ],
            [
              "Templates + overrides + Excel",
              "Standard store-type defaults with senior overrides and Excel compatibility",
              "Shipped: enforced hardware standards without breaking existing workflows.",
            ],
          ],
        },
      ],
    },
    {
      beat: "04 // 20% FASTER PILOTS",
      title: "Predetermined hardware sets cut procurement cycles by 20% in pilots",
      status: "verified",
      content:
        "Measured across pilot store-setup rollouts, standardized store-type templates with built-in validation cut procurement cycle time by 20%.",
      blocks: [
        {
          type: "math",
          heading: "Verified Pilot Outcome",
          lines: [
            {
              key: "Store-setup procurement cycle time",
              value: "-20%",
              note: "Measured across pilot rollouts; baseline figures and screens withheld (confidential)",
              highlight: true,
            },
            {
              key: "Hardware categories standardized",
              value: "Power, network & related",
              note: "Predetermined connected component sets per store type",
            },
          ],
        },
      ],
    },
  ],
  evidenceGaps: [],
};
