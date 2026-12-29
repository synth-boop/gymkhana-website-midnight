import type { Metadata } from "next";
import { InlineScript } from "@/components/inline-script";
import "./theme.css";
import "./globals.css";
import "./original.css";
import "./campus-life.css";
import "./campus2.css";
import "./page-banner.css";
import "./club-deck.css";
import "./club-tiles.css";
import "./council-theme.css";
import "./slider.css";
import "./council-blocks.css";
import "./interhall.css";
import "./calendar.css";
import "./rules.css";
import "./services.css";
import "./senate.css";
import "./snt-about.css";
import "./about.css";
import "./grievances.css";
import "./leadership.css";
import "./hall-of-fame.css";
import "./search.css";
import "./type.css";
import "./look.css";

export const metadata: Metadata = {
  title: { default: "Students’ Gymkhana · IIT Kanpur", template: "%s · Students’ Gymkhana" },
  description: "Explore student councils, campus life, events, and resources at Students’ Gymkhana, IIT Kanpur.",
};

/** The same fonts, weights and address as usf_homepage.html. */
const fonts = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700&family=EB+Garamond:ital,wght@0,400;0,600;1,400&family=Inter:wght@400;600&family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Noto+Sans+Devanagari&family=Open+Sans:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href={fonts} rel="stylesheet" />
    </head>
    <body>
      <InlineScript html="document.documentElement.classList.add('js')" />
      {children}
    </body>
  </html>;
}
