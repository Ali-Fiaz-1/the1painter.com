import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import Reviews from "@/components/home/Reviews";
import Faq from "@/components/home/Faq";
import TrustMarquee from "@/components/home/TrustMarquee";
import BookingSteps from "@/components/inner/BookingSteps";
import { cities } from "@/content/cities";
import { catalog, itemBySlug, topLevel, childrenOf } from "@/content/catalog";
import { site, standardChecklist } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Painting & Remodeling Services in Greater Tulsa",
  description:
    "Residential painting, home remodeling, carpentry, general contracting and mold & moisture assessment in Greater Tulsa. Get matched with a qualified independent professional.",
};

const reasons = [
  { title: "Background checked", body: "Professionals in our referral network are checked before they are eligible to receive homeowner projects, so you are not starting from an anonymous listing." },
  { title: "Qualifications evaluated", body: "Screening looks at qualifications, not just who happens to be free. The aim is someone suited to the kind of work you are asking for." },
  { title: "Matched to your project", body: "We review what you need, including the surfaces, condition and timing you describe, and identify an appropriate independent professional." },
  { title: "Clear written scope", body: "Surfaces, preparation, finishes and exclusions are defined before work starts, which makes proposals easier to compare and surprises less likely." },
  { title: "Final walkthrough", body: "Completion is a defined step. The work is inspected and walked through with you, and open items are talked over before it is called finished." },
  { title: "Warranty on qualifying work", body: "Qualifying work may include a 5-year workmanship warranty under the applicable project terms. Ask what is covered and what is excluded." },
];

// Longer copy under each category on this page.
const more: Record<string, string> = {
  "residential-painting":
    "A lasting paint job starts well before the first coat. Washing, scraping, sanding, patching, caulking and priming decide how the finish looks and how long it holds. Ask for these steps to be written into your scope, along with the coating and sheen for each surface.",
  "home-remodeling":
    "Remodeling usually touches more than one trade. Thinking through layout, materials and the order of work early helps avoid doing anything twice. Tell us which rooms matter most, what is not working today and what you would like to keep.",
  carpentry:
    "Wood outside takes sun, rain and freezing nights, and small soft spots grow if they are painted over. Repairing or replacing damaged boards and trim first gives decks, fences and siding a sound base for stain or paint.",
  "general-contracting":
    "Many homes have a list rather than one big job: a damaged ceiling, a dated texture, trim that needs attention. Grouping these into one request makes it easier to plan who does what and in which order.",
  "mold-moisture-assessment":
    "Stains, odours and peeling finishes are often signs of moisture. Finding where the water comes from matters before anything is covered. An assessment helps you decide what needs to be fixed, cleaned or repaired next.",
};

const clients = [
  { title: "Homeowners", body: "Single rooms, whole interiors, exteriors and remodeling projects in the home you live in. Tell us how you use the space so preparation and protection can be planned around it." },
  { title: "Landlords & property managers", body: "Move-out repaints, wall repairs and make-ready work between tenants, including apartment units and shared areas. Share your turnover date with the request." },
  { title: "Short-term rental hosts", body: "Guest-ready finishes, touch-ups and coordinated improvements between stays. Booking gaps are short, so send the dates the property is empty." },
  { title: "Businesses", body: "Commercial painting for offices, shops and other workplaces. Mention opening hours and any areas that must stay in use while work is under way." },
];

const tips = [
  { title: "Describe the surfaces", body: "Walls, ceilings, trim, cabinets, siding, brick or decking. Rough room counts or sizes are enough to start." },
  { title: "Point out damage", body: "Cracks, stains, peeling paint, soft wood or past leaks. Photos help the professional understand preparation." },
  { title: "Say what finish you want", body: "Colours and sheens you like, or that you would like advice. Note anything that must be matched." },
  { title: "Share your timing", body: "Move dates, events, tenants or pets. Availability depends on the project and the professional." },
];

const guide = [
  { problem: "Paint is peeling or fading outside", slug: "exterior-painting" },
  { problem: "Rooms look marked and dated", slug: "interior-painting" },
  { problem: "Kitchen cabinets are worn but solid", slug: "cabinet-painting" },
  { problem: "Painted or bare brick needs a new look", slug: "brick-painting" },
  { problem: "The bathroom needs updating", slug: "bathroom-remodeling" },
  { problem: "The kitchen no longer works for you", slug: "kitchen-remodeling" },
  { problem: "Trim or boards feel soft", slug: "wood-repair" },
  { problem: "Deck boards or rails are loose", slug: "deck-building" },
  { problem: "Fence or deck has turned grey", slug: "deck-fence-staining" },
  { problem: "Holes or cracks in the walls", slug: "drywall-repair" },
  { problem: "Textured ceiling looks old", slug: "popcorn-ceiling-removal" },
  { problem: "Stains or musty smell keep returning", slug: "mold-moisture-assessment" },
  { problem: "Smoke or pet odor will not leave", slug: "odor-removal" },
  { problem: "Cracks or holes in stucco", slug: "stucco-repair" },
  { problem: "Offices or shop need repainting", slug: "commercial-painting" },
  { problem: "A long list needing several trades", slug: "general-contracting" },
];

const seasons = [
  { title: "Spring", body: "Check siding, trim, decks and fences after winter. Book exterior work before the calendar fills." },
  { title: "Summer", body: "Exterior coating is planned around heat and storms. Surfaces in direct sun may need to wait for shade." },
  { title: "Autumn", body: "Caulk and repair before cold nights arrive. Mild, dry days can suit outdoor finishes." },
  { title: "Winter", body: "A good time for interiors, cabinets, drywall and ceiling work, and for planning remodels." },
];

export default function ServicesPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.the1painter.com";
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: catalog.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `${siteUrl}/services/${c.slug}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />
      <InnerHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Painting, repairs & remodeling"
        title="Our residential & commercial services."
        intro="Tell us about your project and we connect you with a qualified independent professional. Choose a service to see what it can include."
        image="/services/services-banner.jpg"
        alt="Two painters rolling a wall in red and blue"
        level="main"
      />

      <TrustMarquee />

      {/* Overview */}
      <section data-tone="ink" className="relative py-20 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-5 md:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="min-w-0">
            <p data-reveal className="eyebrow">What we help with</p>
            <h2 data-reveal className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.04]">One request for painting, repairs and remodeling.</h2>
          </div>
          <div className="min-w-0 space-y-5 text-lg leading-relaxed text-cream/80">
            <p data-reveal>Most projects are more than a coat of paint. A room may need drywall repair first, an exterior may hide soft trim, and a kitchen refresh can involve cabinets, walls and carpentry at once. These services are listed together so you can describe the whole job in one place.</p>
            <p data-reveal>You tell us what you need. We review it and identify an appropriate independent professional from our network, who then talks with you about pricing, scheduling and the details of the work.</p>
            <p data-reveal>Not sure which service fits? Describe the problem in your own words, such as a stain that keeps coming back or a deck that has turned grey. We can work out where it belongs from there.</p>
          </div>
        </div>
      </section>

      {/* Our services */}
      <section data-tone="ink" className="section-light relative overflow-hidden py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow !text-purple">Our services</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.4rem,5.2vw,4.8rem)] font-semibold leading-[1.02] text-ink">
            Five ways we help with your home.
          </h2>
          <nav aria-label="Service categories" data-reveal className="mt-8 flex flex-wrap gap-3">
            {topLevel.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-[0_12px_30px_-20px_rgba(27,11,58,0.6)] transition-colors hover:bg-purple hover:text-cream">{s.title}</a>
            ))}
          </nav>

          <div className="mt-16 space-y-20 md:space-y-28">
            {topLevel.map((s, i) => (
              <article key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Link
                  href={`/services/${s.slug}`}
                  data-reveal
                  data-from={i % 2 ? "right" : "left"}
                  className={`sheen group block aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_50px_100px_-45px_rgba(27,11,58,0.65)] ${i % 2 ? "lg:order-2" : ""}`}
                >
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span aria-hidden className="font-display absolute left-5 top-5 grid h-14 w-14 place-items-center rounded-2xl bg-white/90 text-xl font-semibold text-purple">0{i + 1}</span>
                </Link>
                <div data-reveal data-from={i % 2 ? "left" : "right"} className="min-w-0">
                  <h3 className="font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.05] text-ink">{s.title}</h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">{s.short}</p>
                  <p className="mt-4 max-w-xl leading-relaxed text-ink/70">{more[s.slug]}</p>
                  <ul className="mt-7 grid gap-2 sm:grid-cols-2">
                    {childrenOf(s.slug).map((c) => (
                      <li key={c.slug}>
                        <Link href={`/services/${c.slug}`} className="group flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-ink shadow-[0_14px_30px_-24px_rgba(27,11,58,0.6)] transition-all hover:-translate-y-0.5 hover:text-magenta">
                          {c.title}<span aria-hidden className="transition-transform group-hover:translate-x-1">&rarr;</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="btn btn-primary mt-8">Explore {s.title}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Problem finder */}
      <section data-tone="purple" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Find the right service</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.03]">What are you seeing at home?</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {guide.map((g) => (
              <div key={g.slug} data-reveal className="h-full">
                <Link href={`/services/${g.slug}`} className="group flex h-full flex-col justify-between gap-6 rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 transition-all duration-500 hover:-translate-y-2 hover:bg-cream hover:text-ink">
                  <span className="font-display text-xl font-semibold leading-snug">{g.problem}</span>
                  <span className="text-sm font-bold text-teal group-hover:text-magenta">{itemBySlug(g.slug)!.title} &rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal planning */}
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow !text-purple">Plan ahead</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.03] text-ink">Painting and repairs through the Tulsa year.</h2>
          <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden data-line className="absolute inset-x-0 -top-4 hidden h-1 rounded-full bg-gradient-to-r from-magenta via-purple to-teal md:block" />
            {seasons.map((s) => (
              <article key={s.title} data-reveal className="rounded-3xl bg-white p-7 shadow-[0_24px_50px_-30px_rgba(27,11,58,0.45)]">
                <h3 className="font-display text-3xl font-semibold text-purple">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section data-tone="magenta" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Who we help</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.03]">For homes, rentals and businesses.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {clients.map((c) => (
              <article key={c.title} data-reveal className="glass glass-dark rounded-3xl p-8" data-tilt>
                <h3 className="font-display text-2xl font-semibold">{c.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-cream/80">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Standard, booking and estimate tips */}
      <section data-tone="ink" className="section-light relative overflow-hidden py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div data-mask className="sheen aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_50px_100px_-45px_rgba(27,11,58,0.65)]">
              <Image src="/services/commercial-painting.jpg" alt="Painting work in progress" fill sizes="(min-width:1024px) 50vw, 100vw" data-pimg className="object-cover" />
            </div>
            <div className="min-w-0">
              <p data-reveal className="eyebrow !text-purple">The standard we ask for</p>
              <h2 data-reveal className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.04] text-ink">What a good job includes.</h2>
              <p data-reveal className="mt-5 max-w-xl leading-relaxed text-ink/70">Use this as a checklist when you discuss your project. It applies to a single bedroom as much as to a full exterior.</p>
              <ul className="mt-7 space-y-3">
                {standardChecklist.map((c) => (
                  <li key={c} data-reveal className="flex gap-3 rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-ink shadow-[0_14px_30px_-24px_rgba(27,11,58,0.6)]">
                    <span aria-hidden className="text-magenta">&#10003;</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <BookingSteps />

          <h3 data-reveal className="font-display mt-20 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold text-ink">What to tell us for a useful estimate</h3>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {tips.map((t) => (
              <article key={t.title} data-reveal className="rounded-3xl border-t-4 border-magenta bg-white p-7 shadow-[0_28px_60px_-35px_rgba(27,11,58,0.5)]">
                <h4 className="text-lg font-bold text-ink">{t.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{t.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About us */}
      <section data-tone="purple" className="relative overflow-hidden py-20 md:py-32">
        <div className="mx-auto grid max-w-[1500px] items-center gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.05fr]">
          <div data-mask className="sheen aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_50px_100px_-40px_rgba(0,0,0,0.7)] lg:aspect-[5/6]">
            <Image src="/services/about.jpg" alt="Loading a paint brush from a tray" fill sizes="(min-width:1024px) 48vw, 100vw" data-pimg className="object-cover" />
          </div>
          <div>
            <p data-reveal className="eyebrow">About us</p>
            <h2 data-reveal className="font-display mt-5 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1.02]">{site.tagline}</h2>
            <p data-reveal className="mt-7 text-lg leading-relaxed text-cream/85">
              {site.fullName} helps homeowners across {site.region} connect with independent painting and remodeling professionals.
            </p>
            <p data-reveal className="mt-4 leading-relaxed text-cream/75">
              Professionals in our referral network are screened and evaluated before they are eligible to receive homeowner project opportunities. Painting and remodeling work is performed by the independent professionals matched with you.
            </p>
            <p data-reveal className="mt-4 leading-relaxed text-cream/75">
              Our goal is simple: a clear scope, careful preparation and a finish you are glad to live with.
            </p>
            <p data-reveal className="mt-4 leading-relaxed text-cream/75">
              Choosing someone to work in your home takes trust. Our part is to make that first choice easier: we collect the details of your project, match it with a screened professional and give you clear questions to ask before anything begins.
            </p>
            <div data-reveal className="mt-9 flex flex-wrap gap-4">
              <Link href="/estimate" className="btn btn-primary">Request a Free Estimate</Link>
              <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow !text-purple">Why choose us</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.02] text-ink">
            A better way to find the right professional.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <article key={r.title} data-reveal className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-[0_28px_60px_-35px_rgba(27,11,58,0.5)] transition-transform duration-500 hover:-translate-y-2">
                <span aria-hidden className="font-display pointer-events-none absolute -right-2 -top-6 text-[7rem] font-semibold text-purple/10 transition-colors duration-500 group-hover:text-magenta/20">{i + 1}</span>
                <span aria-hidden className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-magenta to-purple text-lg font-bold text-white">&#10003;</span>
                <h3 className="font-display mt-6 text-2xl font-semibold text-ink">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section data-tone="ink" className="relative py-20 md:py-24">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Where we serve</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05]">Available across Greater Tulsa.</h2>
          <p data-reveal className="mt-5 max-w-2xl leading-relaxed text-cream/75">Every service can be requested in these communities. Availability is confirmed for your property address.</p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            {cities.map((c) => (
              <Link key={c.slug} href={`/areas/${c.slug}`} className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/15 transition-colors hover:bg-cream hover:text-ink">{c.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <Reviews />
      <Faq />
      <CtaBand />
    </>
  );
}
