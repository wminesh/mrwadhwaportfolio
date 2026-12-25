import type { Metadata } from "next";
import {
  Bebas_Neue,
  JetBrains_Mono,
  Lora,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { BlobTransitionProvider } from "@/components/providers/BlobTransitionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { StyleToggle } from "@/components/ui/StyleToggle";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: ["400"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Minesh Wadhwa — Senior Product Manager",
  description: "Design eye with a builder's bias. Friend first.",
};

const STYLE_INIT_SCRIPT = `(function(){try{var s=window.localStorage.getItem("ui-style");document.documentElement.setAttribute("data-style",s==="halftone"?"halftone":"current");}catch(e){document.documentElement.setAttribute("data-style","current");}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-style="current"
      suppressHydrationWarning
      className={`${bebasNeue.variable} ${plusJakarta.variable} ${lora.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          id="style-init"
          dangerouslySetInnerHTML={{ __html: STYLE_INIT_SCRIPT }}
        />
        <script
          data-goatcounter="https://mineshwadhwa.goatcounter.com/count"
          async
          src="https://gc.zgo.at/count.js"
        />
      </head>
      <body className="min-h-full bg-canvas text-ink-primary selection:bg-signal selection:text-canvas">
        <SmoothScrollProvider>
          <BlobTransitionProvider>
            {children}
            <StyleToggle />
          </BlobTransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
