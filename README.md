# Pranay — Personal Site

Cinematic personal site / portfolio. Built with [Astro](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com). Static output, deploys anywhere.

**Phase 0 — Foundation + hero.** ✅ This is what's here now.

---

## Run it locally

Requires Node 18+.

```bash
npm install
npm run dev       # http://localhost:4321
```

Other commands:

```bash
npm run build     # static output → dist/
npm run preview   # serve the production build locally
```

> Want a look without installing anything? Open **`preview.html`** in a browser. It's a static mirror of the hero (the real site lives in `src/`).

---

## Deploy

The site is fully static, so any host works. Two easy options:

**Vercel**
1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Astro.
3. Deploy. You get a live `*.vercel.app` URL immediately; add a custom domain later.

**Netlify**
1. Push to GitHub.
2. "Add new site" → import. Build command `npm run build`, publish directory `dist`.
3. Deploy → live `*.netlify.app` URL.

After your first deploy, update `site:` in `astro.config.mjs` to your real domain (it's used for canonical URLs and OG tags).

---

## What to edit first

- `src/components/Hero.astro` — headline, lede, and the `email` constant (currently `you@example.com`).
- `src/layouts/Layout.astro` — `<title>` and meta description.
- `src/styles/global.css` — colors live in the `:root` and `@theme` blocks at the top.

The `Take 01` slate in the top-right is intentional — bump it each phase as the site grows.

---

## Roadmap

- [x] **Phase 0** — Foundation, deploy pipeline, cinematic hero
- [x] **Phase 1** — Real positioning + nav, social links
- [x] **Phase 2** — About: bio, skills, the US patent as a credibility anchor
- [ ] **Phase 3** — Projects: 3–4 case-study cards from real work
- [ ] **Phase 4** — The AI flex: an interactive "chat with my CV" element
- [ ] **Phase 5** — Creative range: @pranay.studios tie-in
- [ ] **Phase 6** — Polish: SEO, OG image, analytics, a11y, custom domain
