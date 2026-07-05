![CI](https://github.com/pranaymodukuru/pranaymodukuru.com/actions/workflows/ci.yml/badge.svg)

# pranaymodukuru.com

Cinematic personal site, built with [Astro](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com). Static output, deploys anywhere.

**Live:** [pranaymodukuru.com](https://pranaymodukuru.com)

---

## Use this as a template

All content — name, bio, experience, projects, skills, testimonials — lives in one file: [`src/data/profile.ts`](src/data/profile.ts). Every component under `src/components/` just renders whatever's exported there, so making the site yours is mostly a matter of editing that one file, not hunting through markup.

Click **Use this template** above (or fork), then:

1. **`src/data/profile.ts`** — replace the content, section by section. It's laid out in the same order the sections appear on the page. Array sections (testimonials, reading, projects, skills, experience) render one card per entry; leave `testimonials` or `reading` empty and that section disappears from the page entirely.
2. **`public/og.png`** — replace with your own social share image (1200×630). Regenerate by rendering an on-brand HTML file at that size with headless Chrome (`--headless=new --screenshot`), or design one directly.
3. **`src/styles/global.css`** — swap the palette. Tokens are defined twice, in the `@theme {}` block (Tailwind utilities) and the `:root {}` block (CSS custom properties used by component classes) — keep both in sync.
4. **`astro.config.mjs`** — set `site:` to your real domain once you have one; it drives canonical URLs, OG tags, and `llms.txt`.
5. **`src/layouts/Layout.astro`** — update the JSON-LD `Person` schema and default meta description if you want structured data to match.

You also get, for free, once `profile.ts` is filled in:
- `/cv` — a print-friendly CV page (visitors use Print → Save as PDF; no binary to commit or keep in sync).
- `/llms.txt` — a machine-readable profile endpoint for LLM agents/crawlers.
- A ⌘K command palette (section jumps, copy email, socials, CV link).

---

## Run it locally

Requires Node 22+ (the Astro 5 / Vite toolchain uses `util.styleText`, which needs Node ≥ 20.12; `engines.node` is set to `>=22` so hosts that read it pick a compatible version).

```bash
npm install
npm run dev       # http://localhost:4321
```

Other commands:

```bash
npm run build     # static output → dist/
npm run preview   # serve the production build locally
```

---

## Deploy

The site is fully static, so any static host works.

**Cloudflare Pages** (recommended — unlimited bandwidth on the free tier, fast global CDN, auto preview deploys per PR)
1. Push this repo to GitHub.
2. [dash.cloudflare.com](https://dash.cloudflare.com) → Workers & Pages → Create → Pages → connect the repo. Framework preset: Astro (build command `npm run build`, output directory `dist`).
3. Point your domain's DNS at Cloudflare and attach it in the Pages project's custom domains tab.

**Vercel**
1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Astro.
3. Deploy, then attach your domain under Project Settings → Domains.

**Netlify**
1. Push to GitHub.
2. "Add new site" → import. Build command `npm run build`, publish directory `dist`.
3. Deploy, then attach your domain under Site Settings → Domain management.

**Railway**
1. Push to GitHub.
2. [railway.com/new](https://railway.com/new) → Deploy from GitHub repo → pick the repo. Railway's Railpack builder auto-detects Astro: it runs `npm ci` + `npm run build` and serves `dist/` with Caddy — no extra config needed.
3. Under the service's Settings → Networking, generate a domain (or attach your own).

Note: Railpack picks its Node version from `engines.node` in `package.json`. It's set to `>=22` here — don't loosen it back to `>=18`, or Railpack installs Node 18 and the build fails with `The requested module 'node:util' does not provide an export named 'styleText'` (Astro 5's toolchain needs Node ≥ 20.12).

Whichever host you pick, update `site:` in `astro.config.mjs` to your real domain first — it's baked into canonical URLs and OG tags at build time.

---

## License

Code is MIT-licensed — see [LICENSE](LICENSE). Personal content in `src/data/profile.ts` (name, bio, work history, testimonials) and `public/og.png` is not licensed for reuse; replace it with your own before publishing a fork.

---

## Roadmap

- [x] Foundation, deploy pipeline, cinematic hero
- [x] Real positioning + nav, social links
- [x] About: bio, skills, patents as a credibility anchor
- [x] Projects: case-study cards from real work
- [x] Proof points, cert expander, CV page, `llms.txt`, command palette
- [ ] Interactive "chat with my CV" element
- [x] Creative range: @pranay.studios tie-in
- [ ] Testimonials, reading list, analytics, a11y pass
