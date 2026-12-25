import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TrustMarquee from "@/components/home/TrustMarquee";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import CraftInMotion from "@/components/home/CraftInMotion";
import Transformation from "@/components/home/Transformation";
import Standard from "@/components/home/Standard";
import ProcessStack from "@/components/home/ProcessStack";
import Manifesto from "@/components/home/Manifesto";
import HorizontalProjects from "@/components/home/HorizontalProjects";
import ColourTry from "@/components/home/ColourTry";
import Reviews from "@/components/home/Reviews";
import Videos from "@/components/home/Videos";
import Areas from "@/components/home/Areas";
import Faq from "@/components/home/Faq";
import FinalCta from "@/components/home/FinalCta";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("page", "home", { alternates: { canonical: "/" } });
}

export default async function Home() {
  await loadContent();
  return (
    <>
      <Hero />
      <TrustMarquee />
      <ServicesShowcase />
      <Transformation />
      <CraftInMotion />
      <Manifesto />
      <Standard />
      <HorizontalProjects />
      <ProcessStack />
      <ColourTry />
      <Reviews />
      <Videos />
      <Areas />
      <Faq />
      <FinalCta />
      <Extra type="page" slug="home" />
    </>
  );
}
