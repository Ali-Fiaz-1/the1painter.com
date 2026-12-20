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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.the1painter.com";
// Staging must never be indexed. Set NEXT_PUBLIC_INDEXABLE=true only on production.
const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Painting & Remodeling Professionals in Greater Tulsa`,
    template: `%s | ${site.name}`,
  },
  description:
    "Get matched with qualified independent painting and remodeling professionals in Greater Tulsa. Request an estimate online or call 918-800-2714.",
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: "/img/favicon.png" },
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
