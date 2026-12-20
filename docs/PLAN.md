# The Number 1 Painter: redesign plan (for approval)

Scope now: **front end only**. Database and live form come later. Stage on Hostinger Cloud for client review.

## 1. Stack
| Area | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | Chosen by owner. Runs on Hostinger Node.js hosting; good SEO via server rendering. |
| Styling | Tailwind CSS + CSS variables for the design tokens | Fast, consistent, easy for the team. |
| Animation | **GSAP** (ScrollTrigger, SplitText, MotionPath/DrawSVG where licensed, all free now) + **Lenis** smooth scroll | Scroll-driven reveals, pinned sections, text splits. |
| 3D / paint effect | One lightweight WebGL fragment shader via **OGL** (about 30 KB, not full Three.js) for the flowing-paint background; Three.js only if a scene needs it | Keeps the site fast on phones. Falls back to a CSS gradient. |
| Content | Typed data files in `/content` (services, cities, reviews, FAQs, gallery) | Pages render from data, so moving to MySQL later is a swap of one data layer. |
| Later | MySQL (Drizzle or Prisma), enquiry form API route, small admin | Phase 2 after owner approval. |
| Config | `.env.local` / host env vars, never committed; `.env.example` only | As briefed. |

Repo layout: `src/app` (routes), `src/components` (ui, sections, motion), `src/lib`, `content/`, `public/` (optimised images), `docs/`.

## 2. Design direction
- **Palette (keeps their purple):** deep ink-violet `#1B0B3A` base, brand purple `#4B168C`, hot magenta `#E91E73`, teal `#00AFA5` as accent, warm "gesso" cream `#FFF9F2` for light sections. Gradients move between purple, magenta and teal like wet paint.
- **Type:** display serif **Fraunces** (editorial, premium) and **Manrope** for body and UI. Both are free on Google Fonts.
- **Logo:** use their logo as supplied in the header and footer on a clean surface, plus a typographic wordmark lockup. Optionally a tidied, simplified mark later (needs client sign-off).
- **Feel:** large type, generous space, full-bleed photography, glossy paint textures, subtle grain. Dark hero turning into cream sections.

## 2b. Real media rule (added after owner feedback)
The brush, pen, paint and strokes must be **real photos and real footage, not HTML/CSS/SVG drawings.** Code only plays, masks and scrolls the real media.
- **Intro brush/pen:** real footage of a brush dragging wet paint across a surface (shot on white or black). I convert it to a **mask video/frame sequence** so the real paint stroke itself reveals the hero. A cut-out photo of a real brush (transparent WebP) rides the stroke tip.
- **Paint reveals and scroll colour flow:** real high-resolution paint-pour, smear and splash footage and photos (purple, magenta, teal), used as alpha or luma masks and backgrounds. The WebGL shader only blends this real footage; it does not invent the paint.
- **Imagery:** real brush, roller, swatch and colour-chart photos as cut-outs for parallax. Project photos come from the old site where verified.
- **Format:** H.264 MP4 plus VP9/AV1 WebM, or scroll-scrubbed WebP frame sequences drawn to canvas, with poster frames. Short clips, compressed with ffmpeg, preloaded before the intro ends.
- **Sourcing:** I can't film. Options: (a) you supply or commission real footage, (b) I select **licence-free stock** (Pexels/Pixabay/Unsplash, free commercial licence) and list every file with its source URL in `docs/MEDIA_CREDITS.md`, or (c) a short shoot by the client's own painters. I will ask your OK before downloading any file.

## 2c. Smoothness budget (no lag is a requirement)
- 60 fps target on mid-range phones. Animate only `transform`, `opacity` and WebGL; never layout properties. One shared `requestAnimationFrame` ticker (GSAP + Lenis together).
- Intro media preloaded behind a lightweight loader; hero never waits on 3rd-party scripts. Large media lazy-loaded below the fold; video paused when off-screen.
- Mobile gets lighter assets (smaller video, fewer shader passes); fallback to a poster image if the device is slow or the user prefers reduced motion.
- Verified before every review point: Chrome performance trace (no long frames or layout thrash), Lighthouse mobile, real-device check on the staging link. A motion that stutters gets cut or simplified, not shipped.

## 3. Signature motion
1. **Intro:** a paintbrush draws a thick curling stroke across the screen (SVG path draw). The stroke widens and wipes away the dark cover to reveal the hero. Plays once per session, skippable. Counter or "tagline" line during the draw.
2. **Hero:** headline splits and rises line by line, with a paint-flow shader behind it that reacts to the cursor.
3. **Scroll colour flow:** the background colour field changes with each section (purple, magenta, teal, cream) through the shader and gradient blobs.
4. **Brush-stroke reveals:** images unmask with a rough brush-edge clip-path as they enter.
5. **Services:** pinned horizontal scroll of 9 service "paint cards", with hover colour bleed.
6. **Interactive colour tool:** "Try a colour" on a room photo, with swatches repainting the wall area (mask in canvas). A strong pitch moment.
7. **Before/after slider** on gallery items, and a cursor paint-trail on desktop.
8. **Counters, marquee, magnetic buttons, parallax**, all disabled or simplified for `prefers-reduced-motion`.

## 4. Pages
- **Header** (sticky, transparent to solid, full-screen menu on mobile, Start My Project CTA, phone) and **Footer** (logo, services, areas, phone, referral disclaimer).
- **Home sections:** hero, trust strip, services, "process not a label" standard, how it works (4 steps), reviews, interactive colour tool, gallery teaser, Customer Learning Center (the 8 videos), areas served, FAQ, final CTA.
- **Inner pages:** about, how it works, locations, professional standards (and warranty), reviews, gallery (filter by category plus lightbox), 9 service pages from one rich template, **estimate / contact page** (the form is UI only for now, with validation and a success state; no backend yet), 404.
- **City pages:** one dynamic template for the 12 cities (e.g. `/tulsa`) driven by data. The ~290 old programmatic URLs get redirects or are added later.
- Existing old content is reused. Extra pages from the sitemap (DIY, cost guide, former brand) are not rebuilt unless you want them.

## 5. Headline and copy
The old H1 is long and passive. Proposed replacements (all keep the referral model, with no invented claims):
- **"Beautiful homes start with the right professional."** (my pick)
- "Paint it right. Match with a pro you can trust."
- "Greater Tulsa's way to find a painter who gets it right."
Sub-line: "Tell us about your project. We match you with an independent painting or remodeling professional, screened for our network." The "independent professionals, not employees" disclaimer stays visible near the CTA and in the footer.

## 6. Quality and SEO
Per-page title, description, OG and canonical via Next metadata; JSON-LD (Organization, Service, FAQ, city pages); `sitemap.xml`, `robots.txt`, redirects map from old URLs. Images via `next/image` (WebP/AVIF); lazy videos; Lighthouse target 90+ on mobile; accessible nav, focus states, reduced motion.

## 7. Delivery steps (each ends with something you can look at)
1. Scaffold project, tokens, fonts, Lenis/GSAP setup, asset optimisation.
2. **Header + footer + home page** with the intro and signature motion. **Review point.**
3. Service pages + shared template, about, how it works, standards.
4. Gallery, reviews, locations and city template, estimate page.
5. SEO, redirects, performance, accessibility pass, `next build` check.
6. Hostinger Cloud deploy notes (Node version, build command, env vars, start script).
7. Later: MySQL, working form, admin.

## 8. Things I need or will assume
- **Reviews:** old review images name "That 1 Painter". Plan: show them as a styled gallery with a placeholder note until you approve; no invented quotes.
- **Photos and videos:** reused from the old site; ownership unverified. I'll note which ones are placeholders worth replacing.
- **Hostinger:** I'll assume Node.js 20+ with `npm run build` and `npm start`. Tell me if the plan is static export instead.
- Staging gets `noindex` so it doesn't compete in search.
