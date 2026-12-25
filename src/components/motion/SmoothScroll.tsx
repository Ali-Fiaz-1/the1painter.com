"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { registerGsap, prefersReducedMotion } from "@/lib/gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * One shared ticker: Lenis is driven by GSAP's requestAnimationFrame so scroll
 * position and ScrollTrigger always update in the same frame (no jitter).
 * Also runs the generic [data-reveal] / [data-mask] reveals for every page.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const admin = pathname.startsWith("/admin");

  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    if (admin || prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, autoRaf: false });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, [admin]);

  // Generic reveals, rebuilt on each route change.
  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    window.__lenis?.scrollTo(0, { immediate: true });
    const ctx = gsap.context(() => {
      // Replaying reveals: every time an element scrolls into view (from either
      // direction) it eases in, and it eases back out when it leaves, so scrolling
      // up and down plays the same animation again.
      // On phones tall blocks and late-loading images shift positions, so content is
      // only hidden again when you scroll back above it, never while it is on screen.
      const phone = window.innerWidth < 768;
      const hidden = (el: HTMLElement) => {
        const from = el.dataset.from;
        return { opacity: 0, x: from === "left" ? -90 : from === "right" ? 90 : 0, y: from === "down" ? -60 : from ? 0 : 36 };
      };
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => (c as HTMLElement).hasAttribute("data-reveal")) : [];
        const delay = Math.min(sibs.indexOf(el), 5) * 0.08;
        gsap.fromTo(el, hidden(el), {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.95,
          delay,
          ease: "power2.inOut",
          scrollTrigger: { trigger: el, start: "top 90%", end: "bottom 6%", toggleActions: phone ? "play none none reverse" : "play reverse play reverse" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0 100% 0 0)" }, {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.3,
          ease: "power2.inOut",
          scrollTrigger: { trigger: el, start: "top 88%", end: "bottom 6%", toggleActions: phone ? "play none none reverse" : "play reverse play reverse" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax) || 12;
        gsap.fromTo(
          el,
          { yPercent: -amt },
          {
            yPercent: amt,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Image parallax: inner photos drift slower than their frame (scrubbed, transform only)
      gsap.utils.toArray<HTMLElement>("[data-pimg]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8, scale: 1.18 },
          {
            yPercent: 8,
            scale: 1.18,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      // Connector lines draw themselves as the section scrolls into view
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: 1,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 85%", end: "top 45%", scrub: true },
        });
      });
      // Staggered entrance for groups of cards / rows
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: "power2.inOut",
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 88%", end: "bottom 6%", toggleActions: "play reverse play reverse" },
        });
      });
      // Big headings drift sideways slightly while in view
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const amt = Number(el.dataset.drift) || 40;
        gsap.fromTo(
          el,
          { x: -amt },
          { x: amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    // Re-measure whenever the page height changes (images, fonts, address bar).
    let rt = 0;
    const remeasure = () => {
      window.clearTimeout(rt);
      rt = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    };
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    window.addEventListener("load", remeasure);
    // Safety net: anything sitting in the middle of the screen is never left invisible.
    const rescue = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.3 && +getComputedStyle(n).opacity < 0.05 && !gsap.isTweening(n)) {
          gsap.to(n, { opacity: 1, x: 0, y: 0, duration: 0.7, ease: "power2.inOut", overwrite: "auto" });
        }
      });
    };
    ScrollTrigger.addEventListener("scrollEnd", rescue);
    return () => {
      ro.disconnect();
      window.removeEventListener("load", remeasure);
      ScrollTrigger.removeEventListener("scrollEnd", rescue);
      window.clearTimeout(rt);
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
