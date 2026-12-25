"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { registerGsap } from "@/lib/gsap";
import { nav, site } from "@/content/site";
import { topLevel, childrenOf } from "@/content/catalog";
import { cities } from "@/content/cities";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [section, setSection] = useState(""); // open list inside the phone menu
  const pathname = usePathname();
  const menu = useRef<HTMLDivElement>(null);

  // Close the menu when the page changes (state adjusted during render, not in an effect).
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setOpen(false);
  }

  // Solid background after 40px; hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = 0;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 40);
        setHidden(y > last && y > 400);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Full-screen menu animation.
  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    const { gsap } = registerGsap();
    if (open) {
      window.__lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { clipPath: "circle(0% at 92% 4%)" }, { clipPath: "circle(150% at 92% 4%)", duration: 0.9, ease: "power3.inOut" });
      gsap.fromTo(el.querySelectorAll("[data-mi]"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.06, delay: 0.3 });
    } else {
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
      gsap.to(el, { clipPath: "circle(0% at 92% 4%)", duration: 0.6, ease: "power3.in", onComplete: () => { gsap.set(el, { display: "none" }); } });
    }
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${hidden && !open ? "-translate-y-full" : "translate-y-0"} ${
          solid ? "bg-ink/95 py-2.5 md:bg-ink/60 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-white/20 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.25)] md:inset-x-4 md:top-3 md:rounded-2xl" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-5 md:px-10">
          <Link href="/" aria-label={`${site.name} home`} className="flex items-center gap-3">
            <span className="grid h-14 w-[5.6rem] place-items-center md:h-12 md:w-[4.6rem] overflow-hidden rounded-lg bg-white p-1 shadow-lg">
              <Image
                src="/img/header-logo.webp"
                alt=""
                width={160}
                height={96}
                priority
                className="h-full w-full object-contain"
              />
            </span>
            <span className="hidden whitespace-nowrap leading-none sm:block">
              <span className="font-display block text-lg xl:text-base 2xl:text-lg font-semibold text-cream">The Number 1 Painter</span>
              <span className="mt-1 block text-[0.65rem] font-bold uppercase tracking-[0.24em] text-teal">
                &amp; Remodeling
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-4 whitespace-nowrap xl:flex 2xl:gap-7">
            {nav.map((n) => {
              const link = (
                <Link
                  href={n.href}
                  className="group/l relative block py-2 text-[0.8rem] 2xl:text-sm font-semibold text-cream/85 transition-colors hover:text-white"
                >
                  {n.label}
                  {(n.label === "Services" || n.label === "Service Areas") && <span aria-hidden className="ml-1.5 inline-block text-[0.6rem] opacity-70">&#9660;</span>}
                  <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-magenta to-teal transition-transform duration-500 group-hover/l:scale-x-100" />
                </Link>
              );
              if (n.label !== "Services" && n.label !== "Service Areas") return <div key={n.href}>{link}</div>;
              return (
                <div key={n.href} className="group">
                  {link}
                  <div className="invisible absolute left-1/2 top-full whitespace-normal w-[min(1100px,94vw)] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="rounded-2xl bg-ink-2/95 p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/15 backdrop-blur-2xl">
                      {n.label === "Services" ? (
                        <div className="grid grid-cols-5 gap-6">
                          {topLevel.map((p) => (
                            <div key={p.slug}>
                              <Link href={`/services/${p.slug}`} className="font-display block border-b border-white/15 pb-2 text-base font-semibold text-cream transition-colors hover:text-magenta">
                                {p.title}
                              </Link>
                              <ul className="mt-3 space-y-2">
                                {childrenOf(p.slug).map((c) => (
                                  <li key={c.slug}>
                                    <Link href={`/services/${c.slug}`} className="text-sm text-cream/70 transition-colors hover:text-teal">{c.title}</Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <>
                          <p className="eyebrow mb-4">Greater Tulsa communities we serve</p>
                          <ul className="grid grid-cols-4 gap-x-6 gap-y-2">
                            {cities.map((c) => (
                              <li key={c.slug}>
                                <Link href={`/areas/${c.slug}`} className="block rounded-lg px-3 py-2 text-sm font-semibold text-cream/85 transition-colors hover:bg-white/10 hover:text-teal">{c.name}</Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a href={site.phoneHref} className="hidden whitespace-nowrap text-sm font-bold text-cream md:block xl:max-[1439px]:hidden">
              {site.phone}
            </a>
            <div className="hidden md:block">
              <Link href="/contact" className="btn btn-primary !px-5 !py-3 text-sm">
                Start My Project
              </Link>
            </div>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative z-[70] grid h-12 w-12 place-items-center rounded-xl border border-white/25 bg-white/5 backdrop-blur xl:hidden"
            >
              <span className={`absolute h-0.5 w-5 bg-cream transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-0.5 w-5 bg-cream transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menu}
        style={{ display: "none" }}
        className="fixed inset-0 z-[60] flex-col bg-ink-2"
      >
        <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 pb-28 pt-24 md:px-16">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {[{ label: "Home", href: "/" }, ...nav].map((n) => {
              const big = "font-display text-[clamp(1.9rem,6.5vw,3.2rem)] font-semibold leading-tight text-cream transition-colors hover:text-magenta";
              const link = <Link href={n.href} onClick={() => setOpen(false)} className={big}>{n.label}</Link>;
              if (n.label !== "Services" && n.label !== "Service Areas") return <div key={n.href} data-mi>{link}</div>;
              const groups = n.label === "Services"
                ? topLevel.map((p) => ({ title: p.title, href: `/services/${p.slug}`, items: childrenOf(p.slug).map((c) => ({ label: c.title, href: `/services/${c.slug}` })) }))
                : [{ title: "", href: "", items: cities.map((c) => ({ label: c.name, href: `/areas/${c.slug}` })) }];
              return (
                <div key={n.href} data-mi>
                  <div className="flex items-center justify-between gap-4">
                    {link}
                    <button
                      type="button"
                      aria-label={`Show ${n.label.toLowerCase()} list`}
                      aria-expanded={section === n.label}
                      onClick={() => setSection((v) => (v === n.label ? "" : n.label))}
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/25 text-cream"
                    >
                      <span aria-hidden className={`text-xs transition-transform ${section === n.label ? "rotate-180" : ""}`}>&#9660;</span>
                    </button>
                  </div>
                  {section === n.label && (
                    <div className="mt-3 space-y-5 border-l-2 border-magenta/60 pl-5">
                      {groups.map((g) => (
                        <div key={g.title || n.label}>
                          {g.title && <Link href={g.href} onClick={() => setOpen(false)} className="font-display block text-xl font-semibold text-teal">{g.title}</Link>}
                          <ul className="mt-1">
                            {g.items.map((i) => (
                              <li key={i.href}>
                                <Link href={i.href} onClick={() => setOpen(false)} className="block py-2 text-base text-cream/80 hover:text-teal">{i.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <a data-mi href={site.phoneHref} className="mt-8 inline-block text-lg font-bold text-teal">
            {site.phone}
          </a>
        </div>
        <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-xl border border-white/25 bg-ink-2">
          <span className="absolute h-0.5 w-5 rotate-45 bg-cream" />
          <span className="absolute h-0.5 w-5 -rotate-45 bg-cream" />
        </button>
      </div>
    </>
  );
}
