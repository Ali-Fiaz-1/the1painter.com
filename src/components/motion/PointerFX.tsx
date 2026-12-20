"use client";
import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * Subtle desktop pointer lighting, one shared listener. The normal cursor is
 * left alone and buttons never move away from the pointer.
 *  - .glass            : specular highlight follows the pointer (--mx/--my)
 *  - .glass[data-tilt] : gentle 3D tilt toward the pointer (--rx/--ry)
 *  - .btn              : light spot and a slight tilt (--lx/--ly, --brx/--bry)
 * Skipped on touch devices and for reduced motion.
 */
export default function PointerFX() {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let tilted: HTMLElement | null = null;
    let lit: HTMLElement | null = null;
    const reset = (el: HTMLElement | null, vars: string[]) => el && vars.forEach((v) => el.style.removeProperty(v));

    const move = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;

      const g = t?.closest<HTMLElement>(".glass");
      if (g) {
        const b = g.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width;
        const py = (e.clientY - b.top) / b.height;
        g.style.setProperty("--mx", `${px * 100}%`);
        g.style.setProperty("--my", `${py * 100}%`);
        if (g.hasAttribute("data-tilt")) {
          g.style.setProperty("--ry", `${(px - 0.5) * 7}deg`);
          g.style.setProperty("--rx", `${(0.5 - py) * 7}deg`);
          tilted = g;
        }
      }
      if (tilted && tilted !== g) {
        reset(tilted, ["--rx", "--ry"]);
        tilted = null;
      }

      const btn = t?.closest<HTMLElement>(".btn");
      if (btn) {
        const b = btn.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width;
        const py = (e.clientY - b.top) / b.height;
        btn.style.setProperty("--bry", `${(px - 0.5) * 8}deg`);
        btn.style.setProperty("--brx", `${(0.5 - py) * 10}deg`);
        btn.style.setProperty("--lx", `${px * 100}%`);
        btn.style.setProperty("--ly", `${py * 100}%`);
        lit = btn;
      }
      if (lit && lit !== btn) {
        reset(lit, ["--brx", "--bry"]);
        lit = null;
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return null;
}
