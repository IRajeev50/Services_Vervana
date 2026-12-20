import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import { SITE } from "@/content/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { AnalyticsListener } from "@/components/layout/analytics-listener";
import { ConsentGA } from "@/components/layout/consent-ga";
import { MotionProvider } from "@/components/blocks/motion-provider";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { ldString, organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-fraunces",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Fresh Fruit & Vegetable Supply, Delhi NCR — Vervana",
    template: "%s — Vervana",
  },
  description:
    "Vervana supplies fresh fruits and vegetables to quick-commerce platforms and institutional kitchens across Delhi NCR, Varanasi and Lucknow, sourced to demand and delivered as per platform SOPs.",
  applicationName: "Vervana Services",
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#F6EDE0",
};

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
  variable: "--font-jetbrains",
  preload: false,
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-[4px] bg-ink px-4 py-3 font-medium text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {/* One object per script: some readers expect "@context" at the top level. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldString(organizationJsonLd()) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldString(websiteJsonLd()) }} />
        <MotionProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
        <SmoothScroll />
        <WhatsAppButton />
        <AnalyticsListener />
        {GA_ID && <ConsentGA gaId={GA_ID} />}
      </body>
    </html>
  );
}
