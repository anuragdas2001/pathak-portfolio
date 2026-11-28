# CLAUDE.md — Personal Portfolio: "The Journey"

## Mission

Build (or revamp) my website into a **simple, minimal, aesthetic portfolio that tells my life story, one page per chapter**. Each chapter is its own page that you scroll down, with a gentle **parallax** effect doing the storytelling. Calm, spacious, and quiet, with the work and the story doing the talking.

Feel reference: https://snapa.sites.uprock.pro/ (calm layout, big type, numbered scroll moments, layered depth). **Inspiration only**: do not copy its text, images, logo, layout code, or brand.

**Less is more.** One idea per screen. If an effect or element doesn't make the story clearer or the page calmer, leave it out.

---

## Honesty and ethics rules (highest priority)

- **Never invent facts about me**: no made-up achievements, marks, awards, certifications, clients, metrics, job titles, anecdotes, emotions, or turning points. Missing detail becomes a visible placeholder (`TODO: add ...`) and is listed in the final summary.
- **Interview me before writing any story copy**: for each chapter ask 3–5 short questions (what happened, what changed, a moment I'm proud of, what I learned). Write from my answers in **first person, short sentences, warm and confident**, then let me edit. Any example lines in this file are format samples and must never ship.
- **Law page**: I am an LLB student/candidate unless I say otherwise. Never imply I practise as an advocate. Add a footer note: *"Portfolio content, not legal advice."*
- **OSINT/security (MCA page)**: ethical work only (labs, CTFs, lawful research, my own tools, writeups). Never show real personal data of private individuals; anonymise screenshots; no working exploits or credential dumps.
- **Media page**: only footage, music, images, and fonts I own or have licensed. Credit where needed; flag unclear rights instead of using the asset.
- No photos of other people without consent. No stock or AI-generated imagery or photos of real people for layers without asking me first.
- No analytics, trackers, or third-party embeds unless I approve.

---

## Step 0 — Inspect before building

1. If a portfolio already exists in this repo, identify the framework, package manager, structure, and dev/build commands, and run it once. List its pages, assets (photos, videos, audio, resume PDF, logos), links, and SEO tags. Carry over everything real.
2. Create a git branch (e.g. `feat/journey-portfolio`) so the original is easy to restore.
3. If nothing exists, **propose the stack and wait for my approval** before scaffolding (recommended below).
4. If the existing project is not React-based, tell me the options (migrate, or vanilla Three.js + GSAP only) and wait.

---

## Stack

- **Recommended**: Next.js (App Router) + TypeScript + Tailwind CSS, static-friendly, with content in JSON/MDX files.
- **Approved libraries**: `three` (+ `@react-three/fiber`, `@react-three/drei`), `gsap` (+ ScrollTrigger), and `framer-motion` (published as `motion`; use whichever name is current).
- **Ask me first** before adding anything else (e.g. Lenis smooth scroll, postprocessing, Lottie, UI kits, form services). Check the current license of any GSAP plugin before using it.

**Who does what** (never animate the same property on the same element with two libraries):

| Library | Owns |
|---|---|
| **GSAP + ScrollTrigger** | Scroll-driven parallax layers, pinned beats, text reveals, scroll progress line |
| **Framer Motion** | Page transitions, index overlay, hover and tap states, simple entrance animations |
| **Three.js** | One calm 3D scene on the home hero (optionally one on the Future page). Nothing else. |

In React, create GSAP animations with `useGSAP` (or `gsap.context()`), clean up on unmount, and call `ScrollTrigger.refresh()` after fonts and images load.

---

## Site structure (one page per chapter)

| Route | Page |
|---|---|
| `/` | Home: hero + journey index |
| `/school` | School |
| `/college` | College |
| `/media` | Media & Creative |
| `/communication` | Communication & Personality Development |
| `/teaching` | Teaching |
| `/mca` | MCA — OSINT, cryptography, and more |
| `/business-hr` | BDM & HR |
| `/law` | LLB — Law |
| `/future` | Future Goals |
| `/contact` | Contact |

Ask me to confirm the real years/timeline for each chapter (some overlap in real life, so don't force a strict sequence).

### Home (`/`)
1. **Hero (full screen)**: my name, one calm line about who I am (offer me options; no invented credentials), a soft scroll cue. Background is a quiet layered parallax, with an optional single Three.js scene (slow drifting particles or a soft gradient form). If I provide a cutout portrait, place it as the middle layer.
2. **Journey index**: the chapters as large typographic rows (`01 School`, `02 College` … `09 Future`), each linking to its page. On hover, the row's accent color appears and a small preview fades in. This is the main way to move around.
3. A quiet footer with contact and social links.

### Navigation
- Slim top bar: my name on the left, **Index** button on the right that opens a clean full-screen overlay listing all chapters.
- A thin scroll-progress line at the top of each chapter page, in that chapter's accent color.
- At the bottom of every chapter page: **Next chapter →** (large link showing the next title) and **← Previous**.
- **Page transitions**: a soft cross-fade with a tiny upward drift, and the accent color eases to the next chapter's. Make this work reliably with the router; if a fancy transition is flaky, use a simple fade instead.

---

## Chapter page template (the scroll)

Every chapter page uses the **same template**, roughly 4–6 screens of scroll:

1. **Intro screen**: small meta label (years · place, only if I confirm them), a huge chapter title in the display font, one first-person headline, and a scroll cue, over a gentle parallax background (2–3 layers).
2. **Beats (2–4)**: each is about one screen: a number (`01.`), a short caption (1–3 sentences), and one visual. Images drift at a slightly different speed than the text, which creates the depth. Beats come from my real answers.
3. **Evidence**: a clean, spacious grid of projects, certificates, or media for that chapter.
4. **Takeaway**: one pull-quote or "what it taught me" line, set large.
5. **Next chapter** link.

### Chapter specifics

| Page | Accent | Evidence and extras | Parallax layers (keep to 2–3) |
|---|---|---|---|
| School | `#d9b46a` | Achievement timeline (academics, sports, arts, competitions, leadership), certificates, photos | Warm gradient, floating books/pencils, polaroids drifting up |
| College | `#6fb3c2` | Achievements, clubs, events organised, internships, leadership, awards | Campus skyline silhouettes, drifting badge cards |
| Media & Creative | `#e08a5f` | **Showreel** at top (lazy-loaded, no autoplay with sound, poster image); film/video cards (role, tools, runtime); sound design and audio-manipulation players with captions or transcripts; photo editing **before/after sliders** (keyboard accessible); writing samples; tools strip (Premiere Pro, Photoshop, others I confirm, using Beginner/Intermediate/Advanced only if I confirm) | Film-strip tracks sliding in opposite directions, thumbnails in front |
| Communication & PD | `#a79bd6` | Talks, debates, hosting, workshops (date, venue, context), recordings if I have them, confirmed skills | Soft spotlight beams, microphone silhouette, expanding sound-wave rings |
| Teaching | `#8fbf91` | Teaching philosophy (drafted from my notes), subjects/levels, sample lesson cards (objective, method, outcome), mentoring, optional download; testimonials only if real and permitted | Dark chalkboard panel, doodles that draw themselves |
| MCA | `#5fd1a5` | OSINT, cryptography, other confirmed topics; projects, CTF results, writeups, tools, certifications; show **methodology**, not sensitive detail. Small monospace labels (`[CTF]`, `[TOOL]`, `[WRITEUP]`) are fine here | Faint grid, slow drifting cipher text, optional soft wireframe globe (Three.js) |
| BDM & HR | `#7fa4d9` | Two blocks: Business Development and HR; case-study cards (Context → My role → Actions → Outcome), numbers only if real | Skyline/graph lines, nodes that connect into a network |
| Law (LLB) | `#c27b86` | Current year/semester, interests, moots, legal writing, internships, papers (confirmed only); optional "where law meets tech" note if it reflects my real interests; "not legal advice" footer | Columns at different depths, thin ink-line scales |
| Future | `#e6d3a3` | Roadmap: 1 year, 3–5 years, long term; each with a goal and concrete steps (from my real answers) | Sunrise horizon, stars, a path converging to the horizon, optional Three.js scene |
| Contact | neutral | Email, social/professional links, `mailto:` (or a form only if I approve a backend) | None |

---

## Visual design (minimal and aesthetic)

**Dark, calm, and spacious.** Dark mode only unless I ask for light mode later.

| Token | Value |
|---|---|
| `--bg` | `#0d0e10` |
| `--surface` | `#14161a` |
| `--line` | `#23262d` |
| `--text` | `#e8e6e1` |
| `--muted` | `#8b8f98` |
| `--accent` | the current chapter's accent (table above), used **sparingly**: titles' small details, numbers, links, the progress line |

- **Type**: one elegant serif for big display headings (e.g. Fraunces or Instrument Serif), one clean sans for body (e.g. Inter), and a small mono only for tiny labels. Maximum two families plus mono, self-hosted with `font-display: swap`. Headings are large and light; body text is 60–75 characters wide with a generous line height.
- **Space**: lots of it. Wide margins, big section gaps, one idea per screen. Align to a simple 8px grid.
- **Components**: thin 1px lines, no heavy borders or shadows, subtle hover states (color or underline), square or slightly rounded corners (2–6px).
- **Imagery**: soft, high-quality, with consistent treatment. Layer art must be original or properly licensed (my photos, simple SVG shapes, gradients, textures). Until I supply assets, use clearly marked placeholders.
- **Leave out**: neon glows, scanlines, film grain, glitch effects, custom cursors, magnetic buttons, loud gradients, and clutter.
- Check each chapter accent for WCAG AA contrast on the dark background.

---

## Parallax (one effect, done well)

- Each chapter's intro and beats use **2–3 layers** at different scroll speeds (for example background 0.2×, subject 0.5×, foreground 1.1×). Use GSAP ScrollTrigger with `scrub`. Animate **only `transform` and `opacity`**.
- Text reveals softly, line by line, with a small fade-up that plays once. Keep durations around 0.6–1 s with gentle easing.
- **Pinned beats** are optional: use them only where one visual changes in step with the numbered captions, and keep the pinned distance short.
- Desktop-only mouse parallax of at most about 12 px is allowed on the home hero, using Framer Motion springs.
- **Mobile**: use `gsap.matchMedia()` to reduce to 1–2 layers and drop mouse effects.
- **Reduced motion** (`prefers-reduced-motion`): layers stay static, reveals become simple fades or nothing, and the 3D scene is replaced by a static image or CSS gradient. Content is identical.
- **Never hijack native scroll**: anchors, keyboard scrolling (Space, PageDown, arrows), and find-in-page must keep working.

### Three.js rules
- Home hero (and optionally Future) only. One persistent `<Canvas>` per page that uses it.
- Load via dynamic import (SSR disabled) **after first paint**, so the DOM hero text is the LCP element.
- Cap pixel ratio (`dpr={[1, 1.75]}`), keep geometry and shaders light, dispose resources on unmount, pause when off-screen or the tab is hidden.
- **Fallback is mandatory** (no WebGL, reduced motion, `Save-Data`, low-end device, small screen): a static poster or CSS gradient.
- Essential text and links are always real DOM, never only in the canvas.

---

## Content model (keep content out of code)

```
content/
  profile.json         # name, tagline, links, resume path
  school.json
  college.json
  media.json
  communication.json
  teaching.json
  mca.json
  business-hr.json
  law.json
  future.json
public/assets/         # images, posters, audio, resume.pdf
```

Each chapter file holds a `scene` object: `{ metaLabel, headline, beats[], evidence[], pullQuote, layers[] }`. Evidence items support `title`, `date`, `description`, `tags`, `links`, `media`, `credits`. Create the schema first, fill it with `TODO` placeholders, then ask me for the real data chapter by chapter.

---

## Accessibility, performance, SEO

- Semantic landmarks, one `h1` per page, logical heading order, full keyboard navigation with a visible `:focus-visible` ring in the accent color, 44×44px touch targets.
- Meaningful `alt` text (empty for decorative layers); decorative layers use `aria-hidden="true"` and `pointer-events: none`. Video has captions or transcripts, with no autoplay with sound. Audio players and before/after sliders work by keyboard and screen reader.
- The index overlay traps focus while open, closes on Escape, and returns focus to its button.
- Mobile-first; test at 360, 768, 1024, 1440px with no horizontal scroll.
- Lighthouse targets: **Performance ≥ 90 desktop and ≥ 80 mobile, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 90**. LCP under 2.5 s and CLS under 0.1 on a mid-range phone (set image width/height, lazy-load below the fold, AVIF/WebP, responsive `srcset`).
- Heavy media (full films, long audio) loads on demand or links out.
- Unique `<title>` and description per page, Open Graph/Twitter tags with a preview image, sitemap, `robots.txt`, favicon, `theme-color` `#0d0e10`, and `Person` structured data with only confirmed facts.

---

## Implementation workflow

1. Confirm the stack, install the approved libraries, and set up tokens (base colors, type, spacing, per-chapter accent).
2. Build the shell: top bar, Index overlay, progress line, page transitions, footer.
3. Build the **chapter page template** component (intro, beats, evidence, takeaway, next link) and the content schema with placeholders.
4. Build Home: hero (with the optional Three.js scene and its fallback) and the journey index.
5. Build chapter pages **one at a time** in order (School → College → Media → Communication → Teaching → MCA → BDM & HR → LLB → Future → Contact). For each: interview me, gather or create layer art, write beats from my answers, add parallax, add the reduced-motion fallback, and check it in the browser.
6. Polish: hover and focus states, favicon, OG image, 404 page.
7. Audit: accessibility, responsive breakpoints, Lighthouse, and a read-through for any claim I did not provide.
8. Clean up: remove dead code and unused assets; the build must pass with no new warnings.

Make small commits per step (e.g. `feat: chapter page template`, `feat: media page`).

---

## Definition of done

- Home plus one page per chapter, all using one consistent, minimal template, with soft parallax and smooth page transitions.
- Simple, calm, and aesthetic: lots of whitespace, restrained accent color, no clutter.
- All story copy comes from my real answers; nothing invented; every missing detail is a visible `TODO` listed in the summary; nothing copied from the reference site.
- Passes the accessibility checklist and Lighthouse targets; the reduced-motion/low-end fallback works.
- Build and dev server run cleanly.
- Final summary lists: what was built, files touched, content I still need to provide, decisions awaiting me, and how to revert.

## Ask me before

- Adding any dependency beyond the approved stack, or any third-party script, embed, tracker, or backend.
- Adding content I did not provide (bios, stats, skill levels, testimonials, goals).
- Removing any existing page or section from a current project.
- Using music, footage, fonts, or images with unclear licenses, or stock/AI imagery, or photos of real people.
- Publishing or deploying anything.