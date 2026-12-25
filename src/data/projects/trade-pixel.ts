import type { CaseStudy } from "./types";

export const tradePixelStudy: CaseStudy = {
  index: "LAB",
  slug: "trade-pixel",
  category: "Product",
  tags: ["Personal Lab", "Local-First", "FastAPI", "SQLite", "Kite MCP"],
  eyebrow: "Personal Lab · NSE Swing Workspace",
  title: "TradePixel — NSE Swing Scanner & GTT Workspace",
  hook: "Local-first Indian equity swing-trading workspace uniting Screener.in shortlists, chart study, walk-forward backtests, and Zerodha GTT execution.",
  heroMetric: "4/5 Gates",
  heroMetricLabel: "Before GTT execution",
  job: {
    company: "Personal Lab",
    role: "Creator & Builder",
    period: "Side Build · Local FastAPI + SQLite",
  },
  metrics: [
    { label: "FastAPI + SQLite", scope: "Local-First" },
    { label: "Kite MCP", scope: "Zerodha GTT Sync" },
    { label: "Mon/Wed/Fri Scans", scope: "Walk-Forward Backtest" },
  ],
  beats: [
    {
      beat: "01 // SUMMARY",
      title: "Scanning, chart study, and Zerodha execution in one UI",
      status: "verified",
      tldr: "Built TradePixel with Python, FastAPI, SQLite, TradingView Lightweight Charts, and Zerodha Kite MCP so Screener.in shortlists, regime checks, chart-study scoring, and risk-sized GTT orders live in one local workspace.",
      content:
        "I built TradePixel with Python, FastAPI, SQLite, and Zerodha Kite MCP so Screener.in shortlists, market regime checks, chart-study scoring, and risk-sized Good Till Triggered (GTT) orders live in one local app. Every candidate moves from scan to order ticket without leaving the workspace.",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "TradePixel unifies Indian equity (NSE) delivery swing trading in a single local workspace built on Python, FastAPI, SQLite, TradingView Lightweight Charts, and Zerodha Kite MCP.",
            "The Scanner & Chart Study view pairs the top status bar (Regime: BULL, Open: 1/3, Universe: 31, Kite MCP: Connected) with a ranked candidate table and a Market Pulse sidebar covering Nifty 50, Nifty 500, India VIX, and Sector Rotation 20D RS.",
          ],
        },
        {
          type: "media-grid",
          heading: "1. Scanner & Chart Study",
          columns: 2,
          items: [
            {
              src: "/tools/trade-pixel/scanner-chart-study.png",
              alt: "TradePixel Scanner & Chart Study workspace showing ranked NSE candidates and Market Pulse sidebar",
              title: "Scanner & Market Pulse",
              caption:
                "Regime status bar, ranked candidate table (MEDANTA, SHARDAMOTR, KOVAI, CORONA, LTTS), and Market Pulse sidebar.",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
    {
      beat: "02 // THE FRICTION",
      title: "Disconnected tools broke discipline at every handoff",
      status: "verified",
      tldr: "Running Screener.in exports, TradingView checks, manual sizing math, and Zerodha Kite order entry across separate tools made enforcing regime and risk rules hard to sustain.",
      content:
        "Managing Screener.in exports, TradingView chart checks, manual position-sizing math, and Zerodha Kite order entry across separate tools was difficult to sustain consistently. Context broke at every handoff, making it hard to enforce the same regime, setup, and risk rules on every trade.",
      blocks: [
        {
          type: "comparison",
          left: {
            badge: "BEFORE · DISCONNECTED",
            title: "Context lost between tabs",
            points: [
              "Screener.in CSV exports tracked separately from chart tabs.",
              "Manual position-sizing math in spreadsheets before each trade.",
              "No shared gate linking backtest expectancy to Zerodha Kite order tickets.",
            ],
          },
          right: {
            badge: "AFTER · UNIFIED PIPELINE",
            title: "Ingest -> Scan -> Readiness -> GTT",
            points: [
              "Screener.in shortlists flow directly into regime and sector-RS scoring.",
              "120-Day Decision Chart + Chart Study + OOS Backtest Edge gate every ticket.",
              "Risk-sized GTT orders and paper/live journal entries share one SQLite store.",
            ],
          },
        },
      ],
    },
    {
      beat: "03 // TRADE-OFF",
      title: "Local SQLite with gated readiness over scattered scripts",
      status: "verified",
      tldr: "Chose a local FastAPI and SQLite pipeline wired to Zerodha Kite MCP over separate spreadsheets and scripts, keeping market history, strategy thresholds, and trade logs local and instant.",
      content:
        "I chose a local FastAPI and SQLite architecture wired to Zerodha Kite MCP over keeping separate spreadsheets and scripts so every setup, chart-study verdict, and GTT ticket shares one source of truth. Trading away cloud hosting kept market history, strategy thresholds, and trade logs local and instant.",
      blocks: [
        {
          type: "table",
          columns: ["Option", "Trade-Off", "Decision"],
          rows: [
            [
              "Separate scripts + spreadsheets",
              "Quick to hack individually, but regime, sizing, and order logs drift apart",
              "Rejected",
            ],
            [
              "Local FastAPI + SQLite + Kite MCP",
              "Runs locally instead of cloud-hosted, keeping market history and thresholds instant and private",
              "Shipped",
            ],
          ],
        },
        {
          type: "media-grid",
          heading: "Readiness Gates & GTT Ticket (MEDANTA)",
          columns: 2,
          items: [
            {
              src: "/tools/trade-pixel/chart-study-medanta.png",
              alt: "TradePixel MEDANTA 120-Day Decision Chart and readiness gate",
              title: "Chart Study & Readiness Gate",
              caption:
                "MEDANTA (BULL + LEADING sector): 120-Day Decision Chart, Chart Study (92/100), and NOT READY (4/5) failing on Backtest Edge (-0.05R).",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/trade-pixel/verdict-gtt-ticket.png",
              alt: "TradePixel Pass Watch Skip verdict controls and MEDANTA GTT Ticket",
              title: "Verdict & Risk-Sized GTT Ticket",
              caption:
                "Pass/Watch/Skip controls paired with MEDANTA GTT Ticket (Qty: 6, Value: ₹9552.6, Risk: ₹496.2 / 5.19%).",
              width: 1280,
              height: 800,
            },
          ],
        },
      ],
    },
    {
      beat: "04 // OUTPUT",
      title: "Mon/Wed/Fri digests, walk-forward backtests, and GTT sync",
      status: "verified",
      tldr: "Every candidate clears regime, chart-study, and backtest gates before reaching Zerodha, alongside Mon/Wed/Fri scan digests and active/stale GTT sync.",
      content:
        "Mon/Wed/Fri scans track setup lifecycles in digests, backtests measure gross-R walk-forward expectancy alongside live signal outcomes, and active or stale GTTs sync directly with Zerodha.",
      blocks: [
        {
          type: "media-grid",
          heading: "Digests, Backtest & Journal, and Zerodha GTTs",
          columns: 2,
          items: [
            {
              src: "/tools/trade-pixel/scan-digests.png",
              alt: "TradePixel Mon/Wed/Fri Scan Digest showing BULL market breadth and setup flags",
              title: "2. Scan Digests",
              caption:
                "Mon/Wed/Fri Scan Digest (2026-12-23) with Market Summary (BULL, 92.9% breadth), New, Active, and Expired Flags.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/trade-pixel/backtest-journal.png",
              alt: "TradePixel Gross-R Walk-Forward Backtester and Trade Journal",
              title: "3. Backtest & Journal",
              caption:
                "Gross-R Walk-Forward Backtester, Live Scanner Signal Outcomes, Zerodha Holdings, and Paper/Live Trade Journal.",
              width: 1280,
              height: 800,
            },
            {
              src: "/tools/trade-pixel/active-stale-gtts.png",
              alt: "TradePixel All Active Zerodha GTTs view showing active and stale orders",
              title: "4. Active & Stale GTTs",
              caption:
                "Live Zerodha GTT sync highlighting active orders (PRIVISCL) and stale warnings (MEDANTA 3d STALE) with one-click Cancel.",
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
