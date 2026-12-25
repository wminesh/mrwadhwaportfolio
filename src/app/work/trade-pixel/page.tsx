import type { Metadata } from "next";
import { CaseStudyPageShell } from "@/components/work/CaseStudyPageShell";
import { tradePixelStudy } from "@/data/projects/trade-pixel";

export const metadata: Metadata = {
  title: "TradePixel — NSE Swing Scanner & GTT Workspace | Minesh Wadhwa",
  description:
    "Local-first NSE swing-trading scanner, chart study, walk-forward backtester, and Zerodha Kite MCP GTT workspace.",
};

export default function TradePixelPage() {
  return <CaseStudyPageShell study={tradePixelStudy} />;
}
