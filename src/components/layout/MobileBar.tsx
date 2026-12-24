"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** Phone-only action bar: the two things a visitor wants to do, always in reach. */
export default function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <div aria-hidden className="h-20 lg:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-white/20 bg-ink/85 px-3 py-3 backdrop-blur-xl transition-transform duration-500 lg:hidden ${
          show ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a href={site.phoneHref} className="btn btn-ghost !px-3 !py-3.5 text-xs">Call now</a>
        <Link href="/contact" className="btn btn-primary !px-3 !py-3.5 text-xs">Free estimate</Link>
      </div>
    </>
  );
}
