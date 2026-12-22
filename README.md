# I AM 40 — The Helping Hand 40th Anniversary Microsite

Microsite for The Helping Hand (THH) 40th anniversary, exported from the Figma Make
file "Anniversary Microsite Homepage".

Pages: Home (`/`), History (`/journey`), Donor Impact (`/impact`), 40 stories (`/stories`) and one page per story (`/stories/<name>`).

Hosting: serve the site from the root of a domain, and return `index.html` for unknown paths (SPA fallback), otherwise refreshing or sharing an inner page fails. `vercel.json` (Vercel) and `public/_redirects` (Netlify, Cloudflare Pages) already set this up; other hosts need the same rule.

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # preview the build
```

Stack: React 19, Vite, Tailwind CSS 4, TypeScript.

## Adding a story

One file per story in `src/content/stories/`, photos in `public/media/stories/`. Staff guide: [docs/ADD-A-STORY.md](docs/ADD-A-STORY.md). Rules for AI tools (Lovable reads them by itself): [AGENTS.md](AGENTS.md).
