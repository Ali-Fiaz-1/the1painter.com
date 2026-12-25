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
import ContentSync from "@/components/cms/ContentSync";
import SiteOnly from "@/components/cms/SiteOnly";
import { loadContent } from "@/lib/cms/content";
import { publicPart, seoSettings } from "@/lib/cms/public";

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

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  const { discourage, google, bing } = await seoSettings();
  return {
    ...{
    metadataBase: new URL(siteUrl),
    title: {
      default: `${site.name} | House Painters & Remodeling in Tulsa, OK`,
      template: `%s | ${site.name}`,
    },
    description:
      "Hire Tulsa and Northeast Oklahoma painters and remodelers directly. Certified painters, daily quality checks and a 5-year workmanship warranty. Call 918-800-2714.".replace("918-800-2714", site.phone),
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: site.name,
      images: ["/img/approved-home-hero.jpg"],
    },
  },
    ...(discourage ? { robots: { index: false, follow: false } } : {}),
    ...(google || bing ? { verification: { google, other: bing ? { "msvalidate.01": bing } : undefined } } : {}),
  };
}

export const viewport: Viewport = {
  themeColor: "#140828",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await loadContent();
  const { ga } = await seoSettings();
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
        {/* First, so the header and everything after it sees the published content. */}
        <ContentSync data={publicPart(content)} />
        {/* Lets our "Website preview" tool recolour and rename the site inside its frame. Inactive otherwise. */}
        <script dangerouslySetInnerHTML={{ __html: 'window.SIS_PREVIEW={allowOrigins:["https://confident-limegreen-goat-53.hostingersite.com","https://systematicitsolutions.com","https://www.systematicitsolutions.com"],colorVars:{primary:"--magenta",accent:"--teal"},brand:"The Number 1 Painter",phone:"918-800-2714"};'.replace("918-800-2714", site.phone) }} />
        <script src="/sis-preview.js" defer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema()) }} />
        <SiteOnly>
          <ColourFlow />
          <PointerFX />
          <Intro />
        </SiteOnly>
        <SmoothScroll>
          <SiteOnly>
            <Header />
          </SiteOnly>
          <main>{children}</main>
          <SiteOnly>
            <Footer />
            <MobileBar />
          </SiteOnly>
        </SmoothScroll>
        {ga && (
          <SiteOnly>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
            <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;if(a.href.indexOf('tel:')===0)gtag('event','call_click');else if(a.href.indexOf('housecallpro')>-1)gtag('event','booking_click')});` }} />
          </SiteOnly>
        )}
      </body>
    </html>
  );
}
