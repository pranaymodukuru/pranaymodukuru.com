# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # dev server at http://localhost:4321
npm run build     # static output → dist/
npm run preview   # serve the production build locally
```

No test runner or linter is configured.

## Architecture

**Stack:** Astro 5 (static output) + Tailwind CSS v4. Tailwind v4 is wired in via `@tailwindcss/vite` as a Vite plugin in `astro.config.mjs` — there is no `tailwind.config.*` file and no PostCSS config.

**Page composition:**

- `src/data/profile.ts` — single source of truth for all content (personal info, experience, projects, skills, certifications, proof points, testimonials, reading list). Components are pure presentation; edit content here, not in components. Sections like Testimonials and Reading render only when their data arrays are non-empty.
- `src/layouts/Layout.astro` — HTML shell: fonts (Fraunces / Inter / JetBrains Mono), meta/OG/twitter tags, JSON-LD Person schema, film-grain overlay div. Accepts optional `title` and `description` props with sensible defaults.
- `src/pages/index.astro` — composes Layout + all section components (SiteHeader, Hero with ProofPoints, About, Experience, Testimonials, Projects, Education, Skills, Reading, Hobbies, Contact, NavSidebar, CommandPalette). SiteHeader is a fixed bar that slides in once the hero scrolls out (same IntersectionObserver pattern as NavSidebar). Experience roles show a one-line `summary` with bullets behind a `<details>` expander; patent cards stay outside the collapse.
- `src/pages/cv.astro` — print-friendly CV generated from `profile.ts` (visitors use Print / Save as PDF; no CV binary is committed).
- `src/pages/llms.txt.ts` — machine-readable profile endpoint, also generated from `profile.ts`.
- `src/content/guides/*.md` — one Markdown file per guide, published at `/guides/<file-name>` (schema in `src/content.config.ts`, pages in `src/pages/guides/`, shared shell in `src/layouts/GuideLayout.astro`). Fence a block as ```` ```prompt ```` to give it a copy button. Links are shared in Instagram DMs, so never rename a published file.
- `src/components/CommandPalette.astro` — ⌘K palette ("Scene select"): section jumps, copy email, socials, CV. Opened via keyboard or any `[data-cmdk-open]` element.
- `public/og.png` — 1200×630 social card; regenerate by rendering an on-brand HTML file at that size with headless Chrome (`--headless=new --screenshot`).

**Design system — dual token approach:**
CSS design tokens live in two parallel blocks in `src/styles/global.css`:

1. `@theme {}` — registers tokens as Tailwind utilities (e.g., `font-display`, `text-amber`) for use in future utility-class markup.
2. `:root {}` — CSS custom properties (e.g., `var(--amber)`, `var(--cream)`) used directly in the component CSS classes below.

Both sets mirror the same palette (shadow → mid → teal → amber/amber-soft → cream → muted). When adding tokens, add to both blocks to keep them in sync.

**Hero CSS conventions:**

- BEM-style flat classes (`.frame`, `.hud`, `.stage`, `.eyebrow`, `.btn--primary`) — all defined in `global.css`, not Tailwind utilities.
- Staggered entrance animation system: add `reveal` + a delay class (`d1`–`d5`) to any element to opt it into the `rise` keyframe sequence. Respects `prefers-reduced-motion`.
- `.frame` is a CSS grid (`grid-template-rows: auto 1fr auto`) creating top HUD / center stage / bottom HUD layout.

**`preview.html`** is a self-contained static snapshot of the hero (no build required). Useful for visual reference but the source of truth is always `src/`.

## Roadmap phases

The site is built phase by phase (see README). All main sections exist (nav, about, experience, projects, education, skills, hobbies, contact) plus proof points, cert expander, CV page, llms.txt, and command palette. Still ahead: the interactive CV-chat feature, testimonial/reading content, and creative content. Keep new sections as separate components under `src/components/`.

When the site gets a real domain, update `site:` in `astro.config.mjs` (used for canonical URLs and OG tags).
