import Link from "next/link";
import { site } from "@/content/site";

export default function CtaBand({ title = "Ready to talk about your project?" }: { title?: string }) {
  return (
    <section data-tone="magenta" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[1100px] px-5 text-center md:px-10">
        <h2 data-reveal className="font-display text-[clamp(2rem,4.6vw,3.8rem)] font-semibold leading-[1.05]">{title}</h2>
        <p data-reveal className="mx-auto mt-5 max-w-xl text-cream/80">
          Tell us about your project. You hire our company directly, with a dedicated project manager from start to finish.
        </p>
        <div data-reveal className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="btn btn-primary">Request a Free Estimate</Link>
          <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
        </div>
      </div>
    </section>
  );
}
