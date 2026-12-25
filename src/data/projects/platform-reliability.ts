import type { CaseStudy } from "./types";

export const platformReliabilityStudy: CaseStudy = {
  index: "05",
  slug: "platform-reliability",
  category: "Enterprise Ops",
  tags: ["Enterprise Ops", "99.99% Reliability", "SRE & Observability"],
  eyebrow: "Lowe's India · Senior Product Manager · 2024 – Present",
  title: "99.99% reliability through a six-pillar platform ecosystem",
  hook: "Connected Grafana, Istio, and internal remediation tools across six reliability pillars to hold 99.99% reliability.",
  heroMetric: "99.99%",
  heroMetricLabel: "Platform reliability",
  job: {
    company: "Lowe's India",
    role: "Senior Product Manager",
    period: "Sep 2024 – Present · Bangalore",
  },
  metrics: [
    { label: "99.99% Platform Reliability", scope: "ENTERPRISE" },
    { label: "Six-Pillar Lifecycle", scope: "SRE TO AUTOMATE" },
    { label: "Grafana · Istio · Internal Tools", scope: "STACK" },
  ],
  tldrBeats: [
    {
      beat: "01 // SIX-PILLAR ECOSYSTEM",
      title: "Six reliability pillars united into one ecosystem",
      status: "verified",
      content:
        "United SRE-led, Protect, Detect, Recover, Learn, and Automate into one ecosystem holding 99.99% enterprise reliability.",
      tldr: "United SRE-led, Protect, Detect, Recover, Learn, and Automate into one ecosystem holding 99.99% enterprise reliability.",
    },
    {
      beat: "02 // FRAGMENTED TRIAGE",
      title: "Diverse stacks on fragmented tools stalled live triage",
      status: "verified",
      content:
        "Distinct stacks ran on disconnected tools. Outage triage stalled, feature pressure blocked fixes, and unclosed post-mortems recurred.",
      tldr: "Distinct stacks ran on disconnected tools. Outage triage stalled, feature pressure blocked fixes, and unclosed post-mortems recurred.",
    },
    {
      beat: "03 // LIFECYCLE OVER POINT TOOLS",
      title: "Connected six-pillar lifecycle over isolated point tools",
      status: "verified",
      content:
        "Rejected isolated dashboards and unranked tickets. Sequenced fixes by error budgets, incident recurrence, and team capacity.",
      tldr: "Rejected isolated dashboards and unranked tickets. Sequenced fixes by error budgets, incident recurrence, and team capacity.",
    },
    {
      beat: "04 // 99.99% AT SCALE",
      title: "Grafana, Istio, and internal tools held reliability at 99.99%",
      status: "verified",
      content:
        "Paired Grafana, Istio, and internal tools for shared onboarding, early detection, and closed-loop triage. Platforms held 99.99% reliability (MTTR baselines unavailable).",
      tldr: "Paired Grafana, Istio, and internal tools for shared onboarding, early detection, and closed-loop triage. Platforms held 99.99% reliability (MTTR baselines unavailable).",
    },
  ],
  beats: [
    {
      beat: "01 // SIX-PILLAR ECOSYSTEM",
      title:
        "A six-pillar reliability ecosystem held enterprise platforms at 99.99% reliability",
      status: "verified",
      content:
        "Product direction and cross-team prioritization united six reliability pillars into one connected ecosystem across enterprise applications.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Rather than treating onboarding, monitoring, alerting, and incident queues as independent utilities, every capability was structured as a handoff across six reliability pillars: SRE-led, Protect, Detect, Recover, Learn, and Automate.",
            "Replacing disconnected team tools with shared application onboarding, early anomaly detection, standardized incident triage, and tracked corrective actions kept enterprise platform reliability at 99.99%.",
          ],
        },
        {
          type: "lifecycle",
          heading: "Six-Pillar Reliability Ecosystem",
          stages: [
            {
              id: "sre-led",
              step: "01",
              title: "SRE-led",
              goal: "Establish consistent application onboarding, standard monitoring setup, and enterprise-wide coverage before incidents occur.",
              capabilities: [
                "SRE-led application onboarding routines",
                "Standard monitoring setup and instrumentation",
                "Enterprise-wide coverage tracking",
              ],
            },
            {
              id: "protect",
              step: "02",
              title: "Protect",
              goal: "Grade application resilience proactively and surface structural weaknesses before production traffic exposes them.",
              capabilities: [
                "Consolidated application reliability scorecard",
                "Chaos testing for controlled failure checks",
                "Risk and recommendation trackers",
              ],
            },
            {
              id: "detect",
              step: "03",
              title: "Detect",
              goal: "Surface anomalies and system degradation early enough to act before customers hit broken flows.",
              capabilities: [
                "Automated anomaly detectors across core signals",
                "Observability assistants to speed up initial diagnosis",
              ],
            },
            {
              id: "recover",
              step: "04",
              title: "Recover",
              goal: "Resolve active outages through structured incident management and standardized triage.",
              capabilities: [
                "Incident management tool",
                "Standardized incident triage flow",
              ],
            },
            {
              id: "learn",
              step: "05",
              title: "Learn",
              goal: "Turn root-cause analyses into permanent fixes instead of repeating the same post-mortems.",
              capabilities: [
                "Corrective action tracker tied to incident reviews",
                "Escalation paths for overdue remediation",
                "Criticality matrices to rank engineering follow-through",
              ],
            },
            {
              id: "automate",
              step: "06",
              title: "Automate",
              goal: "Replace repetitive operational checks and manual recovery steps with dependable automation.",
              capabilities: [
                "Automated checks for recurring operational tasks",
                "Self-healing recovery routines",
              ],
            },
          ],
        },
      ],
    },
    {
      beat: "02 // FRAGMENTED TRIAGE",
      title:
        "Accommodating diverse systems onto shared tools without disrupting delivery",
      status: "verified",
      content:
        "Enterprise applications ran on distinct stacks and operational habits, making it hard to move diverse systems onto shared tools while aligning engineers on fixing vulnerabilities.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Connected enterprise applications ran on distinct stacks and different operational habits, making it hard to move diverse systems onto one shared toolset. Teams had to identify which standards and capabilities could work across applications without disrupting delivery goals.",
            "Driving adoption also required sensitive stakeholder alignment: convincing engineering teams that their applications carried reliability vulnerabilities and needed fixes, even alongside competing feature commitments. Meanwhile, disconnected tools stalled live outage investigation, unclosed post-mortems let failures recur, and leadership lacked a consolidated view of application health.",
          ],
        },
        {
          type: "comparison",
          left: {
            badge: "Before",
            title: "Fragmented Systems & Habits",
            points: [
              "Diverse systems on fragmented tools with inconsistent monitoring and onboarding.",
              "Engineers hesitant to prioritize application vulnerabilities alongside feature commitments.",
              "Live triage stalled during investigation and post-mortems went untracked.",
              "No consolidated leadership view of application health.",
            ],
          },
          right: {
            badge: "After",
            title: "Shared Six-Pillar Ecosystem",
            points: [
              "Consistent shared standards across diverse enterprise applications.",
              "Evidence-backed alignment with engineering teams on application gaps.",
              "Guided anomaly detection and standardized incident triage.",
              "Closed-loop remediation and consolidated scorecard visibility.",
            ],
          },
        },
      ],
    },
    {
      beat: "03 // LIFECYCLE OVER POINT TOOLS",
      title:
        "Connecting a shared six-pillar lifecycle instead of shipping point tools",
      status: "verified",
      content:
        "Capabilities were organized around a shared six-pillar lifecycle backed by error budgets, capacity sequencing, and tracked post-incident follow-through.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Adding isolated monitoring widgets or forcing rigid, one-size-fits-all rules across diverse systems would have failed: teams would ignore another dashboard or face disrupted delivery. Treating every reliability ticket equally ignored engineering capacity, while stopping at post-mortem write-ups left the same failures recurring.",
            "Instead, capabilities were organized around a six-pillar lifecycle, focusing on shared standards that worked across systems without disrupting delivery.",
          ],
        },
        {
          type: "table",
          columns: ["Decision", "Rejected Option", "Chosen Approach"],
          rows: [
            [
              "Tooling scope",
              "Isolated point tools and rigid one-size-fits-all rules",
              "Connected six-pillar lifecycle with shared standards across diverse systems.",
            ],
            [
              "Prioritization",
              "Treat every reliability ticket equally",
              "Sequence fixes using error budgets, recurring incident patterns, leadership risk tolerance, and team capacity.",
            ],
            [
              "Post-incident",
              "Stop after root-cause documentation",
              "Wire incident triage into a corrective action tracker, criticality matrix, and escalation path.",
            ],
          ],
        },
      ],
    },
    {
      beat: "04 // 99.99% AT SCALE",
      title:
        "Grafana, Istio, and internal tooling kept enterprise reliability at 99.99%",
      status: "verified",
      content:
        "Connecting Grafana, Istio, and internally built remediation tools across the six-pillar ecosystem maintained 99.99% enterprise platform reliability.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Connecting open-source Grafana (monitoring) and Istio (traceability) with internally built remediation tools gave diverse enterprise applications a consistent reliability backbone without disrupting delivery. Teams gained shared SRE-led onboarding, early anomaly detection and observability assistants for faster diagnosis, and standardized incident triage wired into scorecards, corrective action trackers, and escalation paths to stop recurring issues.",
            "Across the ecosystem, enterprise platforms maintained 99.99% reliability (qualitative improvements in triage speed and diagnosis clarity; specific before-and-after MTTR baselines and scorecard adoption rates unavailable).",
          ],
        },
        {
          type: "math",
          heading: "Architecture & Verified Outcome",
          lines: [
            {
              key: "Core observability & remediation stack",
              value: "Grafana + Istio + Internal Tools",
            },
            {
              key: "Enterprise platform reliability maintained",
              value: "99.99%",
              highlight: true,
            },
          ],
        },
      ],
    },
  ],
  evidenceGaps: [
    "Before-and-after metrics for mean time to resolution (MTTR) or scorecard adoption (currently framed qualitatively)",
    "Concrete example of a recurring vulnerability surfaced and resolved through the Learn/action-tracker loop",
  ],
};
