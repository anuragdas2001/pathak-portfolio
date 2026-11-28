# CLAUDE.md — Master Portfolio: "The Journey"

## Mission

Build (or revamp) my website into **one master portfolio** that tells the story of my life and growth as a sequence of chapters, from school to college, my creative and media work, communication and teaching, my MCA and security work, business and HR, my LLB, and finally my future goals.

The site must feel like **one cohesive story with one design system**, while each chapter has its own mood (accent color, texture, and UI motif). A visitor should be able to scroll the whole journey or jump straight to the part they care about (for example a recruiter jumping to MCA, or a film client jumping to Media).

Style serves content. Every chapter must be easy to scan, honest, and accurate.

**Ambition level: award-winning.** The target is an Awwwards / FWA / CSS Design Awards caliber experience: original art direction, immersive WebGL (**Three.js**), cinematic scroll choreography (**GSAP**), and fluid UI motion (**Framer Motion**). Those awards judge design, usability, creativity, and content together, so the motion and 3D must never cost usability, readability, or performance. See "Award-level interaction stack" below for the full rules.

---

## Step 0 — Inspect before building

1. Check whether a portfolio project already exists in this repo. If yes, identify the framework, package manager, folder structure, and build/dev commands, then run it once to confirm the baseline works.
2. List existing pages, sections, assets (photos, videos, audio, resume PDF, logos), links, and SEO tags. Anything real that already exists must be carried over.
3. Create a git branch (e.g. `feat/master-portfolio`) so the original is easy to restore.
4. If nothing exists yet, **propose a stack and wait for my approval** before scaffolding. Because I want Three.js, GSAP, and Framer Motion, the recommended default is **Next.js (React) + TypeScript + Tailwind CSS**, with `three`, `@react-three/fiber`, `@react-three/drei`, `gsap` (with ScrollTrigger), and `framer-motion` (now published as `motion`; use whichever package name is current), and all content stored in Markdown/JSON files (see "Content model").

Do not switch frameworks or rewrite routing on an existing project without asking. If the existing project is not React-based (Framer Motion and React Three Fiber need React), tell me the options (migrate to React, or use vanilla Three.js + GSAP only) and wait for my decision.

---

## Honesty and ethics rules (highest priority)

- **Never invent facts about me.** No made-up achievements, marks, awards, certifications, clients, view counts, metrics, job titles, or case results. If a detail is missing, insert a clearly marked placeholder (`TODO: add ...`) and list it in the final summary.
- **Legal chapter**: I am a law student / LLB candidate unless I state otherwise. Do not imply I am a practising advocate. Include a short footer note on that chapter: *"Content is for portfolio purposes and is not legal advice."*
- **OSINT / security chapter**: show only ethical work (labs, CTFs, lawful research, my own tools, writeups). Never display real personal data about any private individual (no real names, phone numbers, addresses, photos, or social handles of people who haven't consented). Blur or fully anonymise any screenshots. No working exploit code or credential dumps.
- **Media chapter**: only use footage, music, and images I own or have rights to. Add credits where needed. Flag any asset whose rights are unclear instead of using it.
- **Photos of other people** (classmates, students, event attendees): use only with consent; otherwise leave a placeholder.
- No tracking scripts, third-party embeds, or analytics unless I approve them.

---

## Parallax storytelling direction (reference: https://snapa.sites.uprock.pro/)

The look and feel to aim for is a **scroll-driven, parallax, story-first experience** like the reference site, but with **me and my life as the story** instead of a product. The site should feel like watching a short film about me as you scroll: scenes with depth, big editorial type, and pinned moments that reveal one beat at a time.

### What the reference does (patterns to learn from)
- **Letter-by-letter preloader**: the brand name animates in one letter at a time, then the page reveals. (Mine: my name or initials.)
- **Hero with one hero visual** at the center, a bold statement headline, and one supporting line.
- **Pinned scroll sequences**: a section stays fixed while a series of visuals swap in sync with a numbered list (`01.`, `02.`, `03.`, `04.`) of beats.
- **Oversized editorial typography**: giant headings that mix upright and italic words with a trailing underscore accent (e.g. `Choose_`), plus big stat-style blocks.
- **Small meta labels** that anchor a moment in time and place (e.g. a month/year + location tag with a small circle icon).
- **Swatch-style selector**: pick a named variant and the visual changes. (Mine: the "Choose your lens" selector below.)
- **Device mockup with numbered screens** synced to explanatory text.
- **Minimal sticky menu** with anchor links, and a quiet credits footer.

### Inspiration, not imitation
- **Do not reuse** the reference's text, images, logo, name, layout code, or brand assets. Original art direction, original layout, my own content.
- Leave out its commerce parts (order form, prices, product variants). This is a personal story, not a store.
- I could only read the reference's text and structure, not its animation code. If you can open the live site in a browser, study the motion there; otherwise rely on this spec and propose motion that matches the patterns above.

### Parallax system
- **Layered depth**: build each chapter scene from **3–5 layers** (background, midground, subject, foreground, grain/particles) that move at different scroll speeds (for example 0.2×, 0.5×, 1×, 1.3×). Implement with GSAP ScrollTrigger `scrub` on `y` / `yPercent` for DOM layers, and with scroll-progress-driven camera or layer z-depth in the Three.js canvas.
- **Mouse parallax** (desktop only): subtle ±10–20 px layer shift driven by Framer Motion springs. Off on touch devices and under reduced motion.
- **Pinned scenes**: use ScrollTrigger `pin` for about 2–4 viewport heights per chapter, with beats advancing along a scrubbed timeline. **One beat = one short caption + one visual change.**
- **Chapter transitions**: cross-fade the chapter palette and use a mask wipe, zoom-through, or depth-fade between scenes. No hard cuts.
- **Text**: big headlines reveal line by line or word by word with a masked split-text animation, moving at a slightly different speed from the images so the text has its own depth.
- **Only animate `transform` and `opacity`**. Use `will-change` sparingly, serve right-sized WebP/AVIF images, and use `gsap.matchMedia()` to simplify on mobile (fewer layers, no mouse parallax).
- **Reduced motion**: layers stay static and each scene becomes a simple stacked layout with the same content.

### Layer art and assets
- Layers must be **original or properly licensed**: my own photos and footage, illustrations I create, shapes, gradients, textures, and 3D. No stock people, no copyrighted characters or logos, and no images of real people without consent.
- Ask me for: a **cutout portrait** (PNG/WebP with transparent background), a few photos per chapter, and any objects or props that represent each chapter. Until I supply them, build with clearly marked placeholders (abstract shapes, gradients, simple SVG icons).

### Story structure (written in my voice)
The site reads like a film in four movements, which map onto the chapters below:
1. **Roots**: School, College
2. **Craft**: Media & Creative, Communication & PD, Teaching
3. **Depth**: MCA, BDM & HR, LLB
4. **Horizon**: Future Goals, Contact

Every chapter is a **scene** with this template:
1. **Meta label**: years and place, only if I confirm them (e.g. `2019 — 2021 · City`).
2. **Big headline**: one short first-person line.
3. **2–4 numbered beats** (`01.`–`04.`): each is one real moment, achievement, or lesson with a visual.
4. **Pull quote or "what it taught me"** line.
5. **Evidence link** to projects, media, or certificates.
6. Optional **bridge line** to the next chapter, only when it is true.

Narrative rules:
- **First person, short sentences, warm and confident.** No clichés, no exaggeration, no filler.
- **Never invent anecdotes, emotions, or turning points.** Headlines and beats must come from my real answers. Any example lines in this file or in drafts are format examples only and must not ship.
- **Interview me chapter by chapter before writing**: ask 3–5 short questions each (what happened, what changed, a moment I'm proud of, what I learned, what I'd tell my younger self). Draft from my answers and let me edit.
- Store scenes in the content files, with each chapter JSON holding a `scene` object: `{ metaLabel, headline, beats[], pullQuote, layers[] }`.

### Hero (replaces the reference's product shot)
- Center the hero on a **layered portrait**: my cutout in the middle layer, with small chapter-symbol objects (e.g. clapperboard, microphone, laptop, gavel, book) floating at different depths as parallax layers. Propose this and let me choose; if I have no portrait yet, use a typography-led hero with abstract layers.
- Letter-by-letter name preloader (short, skippable), then a bold statement headline with split-text reveal.
- **"Choose your lens" selector** (Tech / Media / Business / Legal / Teaching), styled like the reference's swatch selector: choosing a lens shifts the hero scene's color and objects and highlights the matching chapters (this is the same filter described in the Prologue spec).
- A sticky minimal menu with chapter anchors, plus a quiet credits footer.

### Parallax layer ideas per chapter (propose, build, and let me pick)

| Chapter | Layers (back to front) |
|---|---|
| School | Soft gradient sky, floating books and pencils, paper texture, polaroid photos sliding up |
| College | Campus skyline silhouettes at 2–3 depths, drifting ID-badge cards, light bokeh |
| Media | Film-strip tracks scrolling in opposite directions, lens flare, grain, thumbnail clips in front |
| Communication | Stage spotlight beams, microphone silhouette, sound-wave rings that expand with scroll |
| Teaching | Chalkboard background, diagram doodles that draw themselves, notebooks drifting in |
| MCA | Terminal grid, cipher/binary rain at different speeds, wireframe globe or network nodes |
| BDM & HR | Skyline and rising graph lines, people-nodes that connect into a network |
| LLB | Columns passing at different depths, ink-line scales, parchment texture |
| Future | Sunrise horizon, stars, a path converging to the horizon, earlier chapters' objects drifting away |

---

## Information architecture (chapters in order)

The home page is a long, scroll-driven journey. Each chapter also has its own deep-link anchor (and a dedicated sub-page if the content is large).

| # | Chapter | Slug | Purpose |
|---|---|---|---|
| 0 | Prologue (hero + quick summary) | `/` | Who I am, what I do, one-line story, key CTAs |
| 1 | School | `#school` | Early achievements and foundation |
| 2 | College | `#college` | College achievements, activities, leadership |
| 3 | Media & Creative | `#media` | Video, film, sound, photo, writing |
| 4 | Communication & Personality Development | `#communication` | Speaking, PD, presence |
| 5 | Teaching | `#teaching` | Teaching skills, mentoring, curriculum |
| 6 | MCA — Tech & Security | `#mca` | OSINT, cryptography, and related work |
| 7 | BDM & HR | `#business-hr` | Business development and people/HR |
| 8 | LLB — Law | `#law` | Legal studies and interests |
| 9 | Future Goals | `#future` | Roadmap and vision |
| — | Contact | `#contact` | Clear, simple, always reachable |

Ask me to confirm the **real years / timeline** for each chapter. Some chapters overlap in real life (for example media work continues throughout), so where it helps, show chapters on a "journey spine" with small parallel-track labels instead of pretending they are strictly sequential.

---

## Prologue (Hero) — spec

- Headline with my name and a single clear line that captures the multi-disciplinary identity (draft options and let me pick; do not invent credentials).
- A short **"TL;DR" strip** with 3–5 role tags (e.g. Creator · Technologist · Educator · Business · Law) that link to the matching chapters.
- Primary CTAs: **Start the journey** (scroll to chapter 1), **Download resume** (if a PDF exists), **Contact**.
- An optional **lens filter** (All / Tech / Media / Business / Legal / Teaching) that highlights and filters projects and skills across the site, so a visitor can see only what's relevant to them.

---

## Chapter specs

For every chapter, use this structure: **chapter number + title → one-sentence intro → highlights → evidence (projects, media, certificates) → skills → "what I learned" takeaway**. Keep each chapter's text short and scannable. **Present every chapter as a parallax scene** following the template in "Parallax storytelling direction"; the structure above is the content that goes inside each scene.

### 1. School — "Foundation"
- Achievement timeline (year, title, short description, optional certificate or photo).
- Categories: academics, sports, arts, competitions, leadership roles.
- Mood: warm amber/gold, soft paper texture, nostalgic but clean.
- UI motif: polaroid-style cards or a notebook-tab timeline.

### 2. College — "Growth"
- Same timeline pattern, with additional groups: events organised, clubs/committees, awards, internships, fests, leadership.
- Mood: teal / deep blue, a more energetic and modern feel.
- UI motif: ID-card or badge-style achievement cards; a counter row (events, awards, roles) **only with real numbers I provide**.

### 3. Media & Creative — "The Studio"
Skills to showcase (show only those I confirm): video editing, Adobe Premiere Pro, cinematic work and film making, content writing, sound design, audio manipulation, Photoshop and photo editing, and related tools I add.
- **Showreel** at the top (self-hosted or a privacy-friendly embed; lazy-load, no autoplay with sound, always provide a poster image).
- **Sub-sections**:
  - *Film & Video*: project cards with thumbnail, role, tools, runtime, and a play modal.
  - *Sound Design & Audio*: custom accessible audio players with waveform visuals and a short note on technique (e.g. layering, mixing, noise reduction). Provide transcripts or captions where there is speech.
  - *Photo Editing*: before/after drag sliders (keyboard accessible).
  - *Writing*: featured pieces with title, medium, and short excerpt or link (respect copyright and do not paste full third-party text).
- **Software/Tools strip**: Premiere Pro, Photoshop, and others I confirm, shown as proficiency chips (no fake percentages; use Beginner / Intermediate / Advanced only if I confirm).
- Mood: cinematic. Letterbox bars, subtle film grain, a warm orange + magenta accent, high contrast.
- UI motif: a **timeline-editor** layout (tracks and clips) for the project gallery, hover scrubbing on thumbnails.

### 4. Communication & Personality Development — "The Voice"
- Speaking engagements, debates, MCs/hosting, presentations, workshops attended or delivered.
- Embed or link recordings where I have them; otherwise list the events with date and context.
- Skills: public speaking, storytelling, interpersonal skills, confidence, facilitation (confirmed ones only).
- Mood: soft violet / indigo with calm, spacious layout.
- UI motif: quote cards and a speaking-engagement list with small audience-size/venue labels (only if provided).

### 5. Teaching — "The Classroom"
- Teaching philosophy (draft from my notes; let me edit), subjects/levels taught, sample lessons or materials, mentoring experience.
- Testimonials **only if I supply real ones** with permission.
- Optional downloadable sample (lesson plan, slides) if I provide one.
- Mood: fresh green with a chalkboard-inspired dark panel.
- UI motif: lesson cards with objective, method, and outcome.

### 6. MCA — "The Lab" (Tech & Security)
- Focus areas: OSINT, cryptography, and other MCA topics I confirm (networking, programming, databases, cloud, etc.).
- Content types: projects, CTF results, lab writeups, tools I built, certifications, research notes.
- Show the **methodology** (how I approach a problem), not sensitive details.
- Mood: **cybersecurity theme** — near-black background `#0a0e14`, neon green `#00ff9c` and cyan `#00e5ff` accents, monospace headings (JetBrains Mono / Fira Code), subtle grid and scanline overlay, terminal-style cards.
- UI motif: terminal window (decorative, harmless typed commands like `$ whoami`), severity-style tags (`[CTF]`, `[TOOL]`, `[RESEARCH]`, `[WRITEUP]`), small encrypted-text reveal animation on hover for cryptography items.
- Respect all OSINT/security ethics rules above.

### 7. BDM & HR — "The Business"
- Two clear sub-blocks: **Business Development** (outreach, partnerships, sales/lead work, strategy, pitching) and **HR** (recruitment, onboarding, people operations, training, engagement).
- Use short **case-study cards**: Context → My role → Actions → Outcome. Include numbers only if real.
- Mood: navy + muted gold, clean corporate typography, lots of white space.
- UI motif: process/funnel diagrams and a simple skills matrix.

### 8. LLB — "The Law"
- Current year/semester, interests (e.g. cyber law, IP, corporate, constitutional), moot courts, legal writing, internships, research papers (confirmed ones only).
- A short "Where law meets tech" bridge block connecting LLB with MCA (only if it reflects my real interests; ask me).
- Mood: deep burgundy + ivory, a serif display font for headings, restrained and formal.
- UI motif: clean case-note cards; a subtle scales-of-justice line icon (original, not a copied logo).
- Include the "not legal advice" note.

### 9. Future Goals — "The Horizon"
- Roadmap with short-term (1 year), mid-term (3–5 years), and long-term vision, each with a goal and the concrete steps/skills to reach it.
- Draft wording from what I share; do not invent ambitions. Ask me for the real goals.
- Mood: iridescent gradient horizon that blends the previous chapters' accent colors.
- UI motif: a path/road or constellation that connects back to earlier chapters, showing how all skills combine.

### Contact
- Email, social/professional links, optional simple form (only with a privacy-respecting backend I approve; otherwise use `mailto:`).
- A friendly closing line and a back-to-top control.

---

## Master design system

### One base, many moods
Define a shared base of design tokens (spacing scale, radius, type scale, shadows, motion durations). Each chapter overrides only a small set of CSS variables:

```
--chapter-accent
--chapter-accent-2
--chapter-bg-tint
--chapter-font-display
```

As the user scrolls, update the active chapter via `IntersectionObserver` and let the accent smoothly cross-fade (300–500 ms). The base layout, spacing, and text styles stay identical so the site feels unified.

### Shared base
- Dark base theme by default (`--bg: #0b0d12`, elevated surface `#12151c`, border `#1f2430`, text `#d7dce5`, muted `#8a94a6`), with an optional light-mode toggle if time allows.
- Body font: a clean sans (Inter or system UI). Display fonts may change per chapter (limit to 3 families total site-wide for performance).
- Consistent card component with a chapter-colored top border and hover lift.
- Consistent section header pattern: `01 / SCHOOL` style label, big title, one-line intro.

### Navigation (the "journey" mechanic)
- **Sticky left progress rail** (desktop) or a compact top progress bar (mobile) with one dot per chapter; active chapter highlighted; clicking jumps to it. Dots must have accessible names (`aria-label="Chapter 3: Media & Creative"`).
- Slim top nav with the chapter names, a "jump to chapter" menu, and a resume button.
- Smooth scrolling, with `scroll-margin-top` set so headings are not hidden under the nav.
- A "Back to top" and "Next chapter" control at the end of each chapter.

### Motion
- Scroll-reveal (fade + 12–20 px translate, once per element).
- Per-chapter signature micro-interactions as listed above, each under ~400 ms, never blocking content.
- **Everything animated must be disabled or reduced under `prefers-reduced-motion`.**
- This is the minimum motion layer. Advanced 3D, scroll choreography, and page transitions are specified in **"Award-level interaction stack"** below.

---

## Award-level interaction stack (Three.js · GSAP · Framer Motion)

These three libraries are **approved** for this project. Use each for what it does best, and keep the site fully usable without them.

### Who does what (avoid overlap)

| Library | Owns | Examples |
|---|---|---|
| **Three.js** (via `@react-three/fiber` + `@react-three/drei`) | All WebGL | Hero scene, per-chapter 3D objects, particle fields, shader effects, image distortion, camera fly-through |
| **GSAP** (+ ScrollTrigger) | Scroll-driven and timeline choreography | Pinned sections, scrubbed timelines, horizontal scroll galleries, split-text reveals, text-scramble effects, SVG line drawing, preloader timeline, chapter color transitions, camera path progress |
| **Framer Motion** | React UI and state-driven motion | Route/page transitions (`AnimatePresence`), layout and shared-element animations, video modal expand/collapse, nav and menu, hover/tap/focus springs, magnetic buttons, custom cursor, 3D tilt cards |

Rules for combining them:
- **Never animate the same property on the same element with two libraries.** If GSAP owns an element's transform, Framer Motion must not touch it (wrap in a separate element if needed).
- Use **GSAP for scroll-driven** motion and **Framer Motion for state/interaction-driven** motion.
- Drive Three.js from **one shared scroll-progress value** (written by ScrollTrigger into a ref or store, read inside `useFrame`). Do not call React `setState` every frame.
- In React, create GSAP animations with `useGSAP` (or `gsap.context()`) and clean up on unmount; kill ScrollTriggers on route changes; register plugins once; call `ScrollTrigger.refresh()` after fonts, images, and layout settle.

### 3D architecture
- Use **one persistent, fixed, full-viewport `<Canvas>`** behind the content that transitions between chapter scenes, rather than many canvases (browsers limit WebGL contexts). Keep `pointer-events: none` except where a scene needs interaction.
- Load the 3D bundle with a **dynamic import (SSR disabled) after first paint**, so the DOM hero text is the LCP element and never waits on WebGL.
- Performance: cap pixel ratio (`dpr={[1, 1.75]}`), use `PerformanceMonitor` to degrade quality adaptively, use `frameloop="demand"` when a scene is static, use instancing for particles, avoid real-time shadows unless essential, dispose geometries, materials, and textures on unmount, and keep shaders simple.
- Assets: compress models (Draco/meshopt GLTF) and textures (KTX2/WebP). Total 3D asset budget about **3 MB or less**. Create any models or textures myself in code or use assets with clear licenses, and credit them.
- **Fallbacks are mandatory**: when WebGL is unavailable, `prefers-reduced-motion` is set, `Save-Data` is on, the device is low-end (low `hardwareConcurrency` / `deviceMemory`), or the screen is small, show a static poster or CSS-gradient version of each scene instead of the live 3D.
- **Essential text, links, and controls are always real DOM**, never drawn only inside the canvas.

### Signature moments (propose these, build them, and let me pick favorites)

| Where | Idea |
|---|---|
| Global | Short, **skippable** preloader (under about 2.5 s, never blocks content); smooth page transitions; custom cursor (off on touch devices); magnetic buttons |
| Prologue | Hero 3D scene reacting to cursor (e.g. a particle field or morphing form that resolves into my name); GSAP split-text intro |
| School | Paper-unfold / page-flip reveals; soft-parallax polaroid cards |
| College | Badge/ID cards with 3D tilt (Framer Motion springs) |
| Media | WebGL hover distortion on project thumbnails; pinned horizontal "film strip" scroll; shared-element expand into a video modal; audio-reactive visualizer (plays only on user action) |
| Communication | Audio-reactive waveform or ring using the Web Audio API for sample clips (user-initiated playback only) |
| Teaching | Chalk-style SVG stroke-draw animations |
| MCA | Three.js wireframe globe or node-network graph (decorative OSINT metaphor, no real data); GSAP text-scramble "decrypt" effect for cryptography items; brief glitch on hover |
| BDM & HR | Funnel and node diagrams that draw themselves on scroll |
| LLB | Deliberately restrained: elegant fades and ink-line draws, minimal motion |
| Future Goals | Scroll-scrubbed **camera fly-through along a path** whose waypoints are the earlier chapters, ending on the horizon |

Smooth scrolling (e.g. Lenis, the usual companion to ScrollTrigger) is **not pre-approved**: ask me first. If added, it must preserve keyboard scrolling, anchor links, and browser find-in-page, and be disabled for reduced-motion users.

### Guardrails
- **No scroll hijacking** that breaks native scroll, anchor links, or keyboard navigation (Space, PageDown, arrows, Tab). Provide a "skip animation / skip to content" link.
- **Photosensitivity**: nothing flashes more than 3 times per second (WCAG 2.3.1). Keep glitch effects to short bursts at moderate contrast.
- **Vestibular safety**: under `prefers-reduced-motion`, remove camera movement, parallax, and large translations; keep simple opacity or color fades.
- **Budgets**: initial JS for first paint about 200 KB gzipped or less (excluding the lazy-loaded 3D chunk); LCP under 2.5 s and CLS under 0.1 on a mid-range phone; hold about 60 fps on a mid-range laptop and degrade gracefully on phones.
- Check for memory leaks when moving between chapters and routes. Add a dev-only FPS/stats overlay that is removed from production builds.
- Test the fallback path as carefully as the full experience.

---

## Content model (keep content out of code)

Store all content in editable files so I can update the site without touching components:

```
content/
  profile.json            # name, tagline, links, resume path
  school.json             # achievements[]
  college.json            # achievements[]
  media/
    projects.json         # video/film/sound/photo/writing items
  communication.json
  teaching.json
  mca.json                # projects, ctfs, certifications
  business-hr.json
  law.json
  future.json
public/assets/            # images, video posters, audio, resume.pdf
```

Each achievement/project item should support: `title`, `date`, `description`, `tags`, `lens` (tech/media/business/legal/teaching), `links`, `media`, `credits`. Create the schema first, fill in with clearly marked `TODO` placeholders, and then ask me for the real data chapter by chapter.

---

## Accessibility (must pass)

- Semantic landmarks and a logical heading order (one `h1`).
- Keyboard navigable everywhere, with a visible `:focus-visible` ring in the chapter accent.
- WCAG AA contrast in every chapter theme, including light-on-accent buttons. Test each chapter's palette, not just the base.
- Video: captions or transcripts; no autoplay with sound; pause control for any looping background video.
- Audio players and before/after sliders fully operable by keyboard and screen readers.
- Decorative layers (grain, scanlines, grid, particles) use `aria-hidden="true"` and `pointer-events: none`.
- Meaningful `alt` text for images; empty `alt` for decorative ones.
- Touch targets at least 44 × 44 px.

## Performance

- Mobile-first; test at 360, 768, 1024, and 1440 px with no horizontal scroll.
- Lighthouse targets: **Performance ≥ 90 on desktop and ≥ 80 on mobile, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 90** (measured with 3D enabled; the reduced-motion/fallback version should score ≥ 90 on mobile).
- Lazy-load images, video, and audio below the fold; use modern formats (AVIF/WebP), responsive `srcset`, and video posters. Never autoload large media.
- Self-host fonts with `font-display: swap`; limit weights.
- Prefer CSS over JS for simple effects, and reserve Three.js, GSAP, and Framer Motion for moments that need them. Pause canvases and timelines when off-screen or when the tab is hidden, and code-split each library so it loads only where used.
- Heavy media (full films, long audio) should link out or load on demand, not ship in the main bundle.

## SEO and sharing

- Unique `<title>` and meta description for the home page and each sub-page; Open Graph and Twitter card tags with a proper preview image.
- Clean, readable URLs; sitemap and `robots.txt`; `theme-color` meta; favicon set.
- Structured data (`Person`) with only facts I have confirmed.

---

## Implementation workflow

1. Confirm the stack, install the approved libraries (`three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `framer-motion`/`motion`), then set up tokens (base + per-chapter variables).
2. Build the layout shell: nav, progress rail, footer, and chapter wrapper component with the section header pattern.
3. Define the content schema and placeholder data files for every chapter.
4. Build the Prologue/hero: letter-by-letter name preloader, layered portrait with parallax, and the "Choose your lens" selector.
5. Build chapters **one at a time in order** (School → College → Media → Communication → Teaching → MCA → BDM & HR → LLB → Future), checking the browser after each. Build each as a parallax scene: gather or create its layer art, then add the pinned beats and scroll choreography, then the reduced-motion fallback. Interview me for each chapter's story before writing any narrative copy.
6. Implement the chapter-theme transition on scroll and the lens filter, then add the persistent 3D canvas, GSAP scroll choreography, and Framer Motion page transitions, with the fallback path built alongside each effect rather than afterward.
7. Polish: hover/focus states, reveal animations, favicon, OG image, 404 page.
8. Audit: accessibility checklist, responsive tests, Lighthouse, and a read-through for any claim I did not provide.
9. Clean up: remove dead code and unused assets; make sure the build passes without new warnings.

Make small commits per step (e.g. `feat: chapter theme system`, `feat: media showreel section`).

---

## Definition of done

- One cohesive site with all nine chapters plus contact, each with its own mood but a shared design system.
- Smooth journey navigation (progress rail, deep links, next/previous chapter).
- Content lives in data files; no invented facts, and every missing detail is a visible `TODO` listed in the summary.
- Media is optimised, accessible, and rights-checked.
- Passes the accessibility checklist and Lighthouse targets; works on mobile and desktop.
- Three.js, GSAP, and Framer Motion are used with clear responsibilities, no property conflicts, no leaks, and a working fallback for reduced-motion, low-end, and no-WebGL users.
- The experience feels award-caliber (distinctive art direction, polished transitions, memorable signature moments) without hurting readability or performance.
- Scrolling the site feels like a story about me: layered parallax scenes, pinned numbered beats, and chapter-to-chapter transitions, all written in my real voice with nothing invented, and nothing copied from the reference site.
- Build and dev server run cleanly.
- Final summary lists: what was built, the files touched, content I still need to provide, decisions awaiting my input, and how to revert.

## Ask me before

- Adding any dependency **beyond the approved stack** (`three`, `@react-three/fiber`, `@react-three/drei`, `gsap` + ScrollTrigger, `framer-motion`/`motion`), such as smooth-scroll libraries (e.g. Lenis), postprocessing, Lottie, or UI kits, and any third-party script, embed, tracker, or backend (including a contact form service). Check the current license terms of any GSAP plugin before using it.
- Adding any content I did not provide, including bios, stats, skill levels, testimonials, or future goals.
- Removing existing sections or pages from a current project.
- Using any music, footage, font, or image whose license is unclear.
- Using stock or AI-generated imagery, or any photo of a real person, for the parallax layers.
- Publishing or deploying anything.