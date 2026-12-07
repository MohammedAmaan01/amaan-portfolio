# Mohammed Amaan — Portfolio

A single-page personal portfolio for Mohammed Amaan: engineer, founder and content creator. Built as a statically rendered Next.js App Router site with a 3D hero scene, case-study modals, a dedicated SeaTrace case study, a command palette and a print-like dark visual system.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 plus a small design-token layer in `app/globals.css` |
| Motion | Framer Motion |
| 3D hero | React Three Fiber + three (custom shader, no external assets) |
| Icons | Lucide plus custom brand SVGs |

## Local development

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |

## Where the content lives

Almost all copy is data, not markup. Edit these files rather than the components:

| File | Controls |
| --- | --- |
| `data/site.ts` | Name, wordmark, location, email, social links, navigation |
| `data/projects.ts` | Project cards and the "Currently building" entry: title, problem, approach, contribution, implemented/planned, stack, status, links |
| `data/seatrace.ts` | SeaTrace case-study detail: pipeline stages, screenshots, role, limitations, next steps, team |
| `data/ventures.ts` | Venture and community roles |
| `data/experience.ts` | Timeline entries |
| `data/skills.ts` | Skill groups and notes |
| `data/content.ts` | Content pillars and video slots |
| `data/exploring.ts` | Currently exploring cards |
| `app/layout.tsx` | Metadata, fonts, JSON-LD, shell |
| `components/ui/ProjectArtwork.tsx` | Generated abstract project covers |

## Before publishing

Everything below that is still open is deliberately incomplete and labelled in the UI. Nothing unreachable is presented as a live link, metric or result.

- [x] **Email**: `mohammedamaan4369@gmail.com` is set in `data/site.ts` with `emailIsPlaceholder: false`. Every email CTA opens a prefilled Gmail compose window (`emailComposeUrl`), not a local mail client.
- [x] **Socials**: GitHub, LinkedIn, Instagram and YouTube are connected in `data/site.ts` and appear in the hero, footer, content section, command palette and JSON-LD.
- [ ] **Videos on the channel**: individual `videoSlots` in `data/content.ts` still need real `youtubeId`, `title` and `description` values; the channel link itself is live.
- [ ] **Project links**: add `github` and/or `demo` URLs in `data/projects.ts`. A link row appears only when a URL exists.
- [ ] **SeaTrace screenshots**: drop four PNGs into `public/seatrace/` with exactly these names: `dashboard-overview.png`, `dashboard-zoomed.png`, `candidate-3-investigation.png`, `candidate-8-investigation.png`. The case study and the featured card reference those paths and show a labelled empty frame until the files exist.
- [ ] **Videos**: add `youtubeId`, `title` and `description` to the slots in `data/content.ts`. The video modal stays closed while `youtubeId` is `null`. Thumbnails use `i.ytimg.com`, already allowed in `next.config.ts`.
- [ ] **Portrait**: add `public/images/portrait.jpg`, then replace the generated portrait block in `components/sections/About.tsx`. The component does not load the file automatically.
- [ ] **Project covers**: SeaTrace uses its real dashboard screenshot; the other covers remain generated artwork and are labelled as such.
- [ ] **Copy review**: read every data file once. Statuses are honest (`Shipped`, `In progress`, `Concept`, etc.) and no user numbers or outcomes are claimed.
- [ ] **Site URL**: set `NEXT_PUBLIC_SITE_URL` to the production origin so metadata, canonical URLs, `robots.txt`, `sitemap.xml` and the OG image resolve correctly.
- [ ] **Open Graph**: review the generated card in `app/opengraph-image.tsx`.

## Accessibility and motion

- Skip link, visible focus rings, semantic landmarks and labelled dialogs.
- Project, video and command dialogs trap Tab focus, close on Escape, lock body scroll and restore focus to the trigger.
- The mobile menu uses the same dialog behaviour, including focus trapping.
- `prefers-reduced-motion` disables the 3D scene, marquee and entrance animations via CSS and `useReducedMotion`.
- Small text was checked against WCAG AA contrast; the latest Lighthouse accessibility run is 100.

## Performance notes

- The 3D hero is lazy-loaded with `next/dynamic` and only mounts on viewports of 768px or wider when WebGL is available and reduced motion is off. Otherwise a CSS orb renders.
- The render loop pauses when the hero leaves the viewport.
- Fonts are self-hosted through `next/font` (Space Grotesk, Inter, JetBrains Mono).
- The page is statically prerendered; no client data fetching.

## Structure

```text
app/
  layout.tsx          Fonts, metadata, JSON-LD, page shell
  page.tsx            Section composition
  work/seatrace/      SeaTrace case-study page
  globals.css         Design tokens, utilities, keyframes, reduced motion
  opengraph-image.tsx Generated social card
  robots.ts, sitemap.ts
components/
  layout/             Navbar, command palette, footer, cursor, scroll progress
  sections/           Hero, About, TechProjects, Ventures, Content, Experience, Skills, Exploring, Contact
  seatrace/           Browser frame, screenshot fallback, pipeline diagram, gallery lightbox
  three/              Hero shader scene
  ui/                 Buttons, cards, artwork, marquee, social links
data/                 All editable content
lib/                  Hooks and helpers (dialog focus trap, active section, hydration)
```

## Verification

Last run:

```text
npm run typecheck  PASS
npm run lint       PASS
npm run build      PASS (7 static routes)
Lighthouse         100 accessibility / 100 best practices / 100 SEO
```

## Deployment

Deployment has not been performed. When approved:

1. Set `NEXT_PUBLIC_SITE_URL` in the host environment.
2. Run `npm run build` and `npm run start`, or connect the repository to Vercel.
3. Re-run Lighthouse against the production URL and check the OG card in a social preview tool.

No analytics, contact backend or CMS is wired up. Email CTAs open Gmail with the address prefilled, and every unfinished asset is labelled as a placeholder.
