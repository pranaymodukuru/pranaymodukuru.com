# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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
- `src/layouts/Layout.astro` — HTML shell: fonts (Fraunces / Inter / JetBrains Mono), meta/OG tags, film-grain overlay div. Accepts optional `title` and `description` props with sensible defaults.
- `src/pages/index.astro` — composes Layout + Hero; no logic of its own.
- `src/components/Hero.astro` — the only component so far; contains all the cinematic hero markup and an inline `email` constant that still needs updating.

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

The site is built phase by phase (see README). Currently at Phase 0 (hero only). Future phases add nav, about/bio, project cards, an interactive CV-chat feature, and creative content. Keep new sections as separate components under `src/components/`.

When the site gets a real domain, update `site:` in `astro.config.mjs` (used for canonical URLs and OG tags).
