import Image from "next/image";
import Link from "next/link";
import QuoteChooser from "./QuoteChooser";

export default function FinalCta() {
  return (
    <section data-tone="ink" className="relative overflow-hidden py-24 md:py-36">
      <Image
        src="/photos/rollers.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={80}
        data-pimg
        className="object-cover saturate-[0.6] blur-[2px]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/75 to-ink/95" />

      <div className="relative mx-auto max-w-5xl px-5">
        <div className="glass glass-dark !bg-ink/60 px-5 py-12 text-center md:px-14 md:py-20">
          <p data-reveal className="eyebrow justify-center">Request an estimate</p>
          <h2 data-reveal className="font-display mt-6 text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.98]">
            Let&apos;s talk about <span className="italic text-magenta">your project.</span>
          </h2>
          <p data-reveal className="mx-auto mt-6 max-w-xl text-lg text-cream/85">
            Tell us what you want to change and we&apos;ll help define the next step.
          </p>
          <QuoteChooser />
        </div>
      </div>
    </section>
  );
}
