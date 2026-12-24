import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Intro from "@/components/motion/Intro";
import ColourFlow from "@/components/motion/ColourFlow";
import PointerFX from "@/components/motion/PointerFX";
import Header from "@/components/layout/Header";
import MobileBar from "@/components/layout/MobileBar";
import Footer from "@/components/layout/Footer";
import { site } from "@/content/site";
import { businessSchema, siteUrl } from "@/lib/schema";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  display: "swap",
});
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Staging must never be indexed. Set NEXT_PUBLIC_INDEXABLE=true only on production.
const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | House Painters & Remodeling in Tulsa, OK`,
    template: `%s | ${site.name}`,
  },
  description:
    "Hire Tulsa and Northeast Oklahoma painters and remodelers directly. Certified painters, daily quality checks and a 5-year workmanship warranty. Call 918-800-2714.",
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    images: ["/img/approved-home-hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#140828",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        {/* Lets our "Website preview" tool recolour and rename the site inside its frame. Inactive otherwise. */}
        <script dangerouslySetInnerHTML={{ __html: 'window.SIS_PREVIEW={allowOrigins:["https://confident-limegreen-goat-53.hostingersite.com","https://systematicitsolutions.com","https://www.systematicitsolutions.com"],colorVars:{primary:"--magenta",accent:"--teal"},brand:"The Number 1 Painter",phone:"918-800-2714"};' }} />
        <script src="/sis-preview.js" defer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
        <ColourFlow />
        <PointerFX />
        <Intro />
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileBar />
        </SmoothScroll>
      </body>
    </html>
  );
}
