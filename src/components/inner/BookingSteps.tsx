import Link from "next/link";
import { site, steps } from "@/content/site";

/** How booking works, as four connected steps. */
export default function BookingSteps() {
  return (
    <div className="mt-20">
      <h3 data-reveal className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-semibold text-ink">How booking works</h3>
      <ol className="relative mt-8 grid gap-6 md:grid-cols-4">
        <span aria-hidden data-line className="absolute left-6 right-6 top-6 hidden h-0.5 bg-gradient-to-r from-magenta via-purple to-teal md:block" />
        {steps.map((s, i) => (
          <li key={s.title} data-reveal className="relative">
            <span className="font-display grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-purple to-magenta text-lg font-semibold text-white ring-8 ring-cream">{i + 1}</span>
            <h4 className="mt-5 text-lg font-bold text-ink">{s.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.body}</p>
          </li>
        ))}
      </ol>
      <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
        <Link href="/estimate" className="btn btn-primary">Request a Free Estimate</Link>
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-purple hover:text-magenta">Book online &rarr;</a>
        <a href={site.phoneHref} className="text-sm font-bold text-purple hover:text-magenta">Call {site.phone}</a>
      </div>
    </div>
  );
}
