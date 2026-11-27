import type { Metadata } from "next";
import { Suspense } from "react";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollState } from "@/components/ScrollState";
import { ChromeGate } from "@/components/ChromeGate";
import { MetaPixel } from "@/components/MetaPixel";
import { Plausible } from "@/components/Plausible";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/lib/site";
import { SITE_DESCRIPTION, organizationLd, websiteLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

// Headlines: Anton stands in for the condensed poster face until Greg confirms the exact font (TODO.md).
// Self-hosted from src/app/fonts (OFL), swap display, latin only.
const anton = localFont({ src: "./fonts/Anton-Regular.ttf", variable: "--font-anton", display: "swap", weight: "400", preload: true });
// The one handwritten line on the site ("Don't worry, we got you.").
const caveat = localFont({ src: "./fonts/Caveat.ttf", variable: "--font-caveat", display: "swap", weight: "400 700", preload: false });

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false, // SKUs only, below the fold; keeps it out of the critical font set
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Home-compostable cups for Victoria cafés`,
    template: `%s · ${site.name}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: site.name,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "shopping",
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: site.name,
    url: "/",
    title: `${site.name} | Home-compostable cups for Victoria cafés`,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: `${site.name} | Home-compostable cups for Victoria cafés`, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { telephone: false },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${anton.variable} ${caveat.variable} ${jetbrains.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ScrollState />
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
        <Analytics />
        <SpeedInsights />
        <Plausible />
        <ChromeGate>
          <Header />
        </ChromeGate>
        <main id="main" className="flex-1">
          {children}
        </main>
        <ChromeGate>
          <Footer />
        </ChromeGate>
      </body>
    </html>
  );
}
