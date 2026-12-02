# Fahim Shahriar · Portfolio

A plain, static portfolio. Next.js 16 (App Router) with `output: "export"`: every page is pre-rendered HTML. All motion is CSS and SVG; no animation libraries, no cookies, no trackers.

## Edit content

Almost everything lives in **`content.ts`**: intro, numbers, chapters, projects, timeline, publications and skills.
The CV download is `public/FAHIM_SHAHRIAR_CV.pdf`. Replace that file when the CV changes.

| File | What it holds |
| --- | --- |
| `content.ts` | All text |
| `app/page.tsx` | Page layout |
| `app/globals.css` | Colours (light/dark), layout, animation keyframes |
| `components/diagrams.tsx` | The animated SVG diagram for each project |
| `components/Behaviors.tsx` | Sticky header, theme toggle, chapter nav, pause buttons, scroll fade-in |

Each diagram loops in three phases that match the project's three numbered steps.
In the SVG, `ph1`/`ph2`/`ph3` make an element appear in that phase and `d1`/`d2`/`d3` draw a line.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project**, import the repo. It detects Next.js automatically, so keep the defaults.
3. Add the custom domain under **Settings → Domains** (e.g. `portfolio.fahimworks.dev`), and update the DNS record your registrar shows to the value Vercel gives.
