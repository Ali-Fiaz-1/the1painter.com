import BeforeAfter from "./BeforeAfter";

export default function Transformation() {
  return (
    <section data-tone="purple" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="max-w-3xl">
          <p data-reveal data-from="left" className="eyebrow">From tired to finished</p>
          <h2 data-reveal data-from="left" className="font-display mt-5 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1.02]">
            Watch an old home become new.
          </h2>
          <p data-reveal data-from="left" className="mt-6 max-w-xl text-cream/80">
            Fresh paint, remodeled kitchens and bathrooms. Qualified professionals prepare, protect and finish the work so the result lasts.
          </p>
        </div>
        <div data-reveal className="mx-auto mt-12 max-w-[1200px]">
          <BeforeAfter />
        </div>
      </div>
    </section>
  );
}
