# Vishnu M U — Portfolio

Personal portfolio built with **Next.js (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui**.

## Run locally

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
```

## Edit content

Almost everything you'll want to change lives in **`src/lib/site.ts`** — name, role, links,
experience, skills, projects, certifications and contact details. Anything in `[brackets]`
is a placeholder.

| What | Where |
| --- | --- |
| Text & data | `src/lib/site.ts` |
| Colours, fonts, animations | `src/app/globals.css` |
| Page sections | `src/components/sections/*` |
| Header / theme toggle | `src/components/site-header.tsx`, `theme-toggle.tsx` |
| shadcn/ui primitives | `src/components/ui/*` (add more with `npx shadcn@latest add <name>`) |

## Build & deploy

The site is configured as a **static export** — `npm run build` writes plain HTML/CSS/JS to `out/`.

- **Vercel / Netlify:** import the repo; defaults work.
- **GitHub Pages (user site `<user>.github.io`):** publish the `out/` folder.
- **GitHub Pages (project site `<user>.github.io/<repo>/`):** build with
  `NEXT_PUBLIC_BASE_PATH=/<repo> npm run build`, then publish `out/`.

### Site URL (SEO & link previews)

The canonical URL, social preview card (`/og.png`), `sitemap.xml` and `robots.txt` are built from
`site.url` in `src/lib/site.ts` (default `https://vishnu-m-u.github.io`). If you deploy elsewhere,
change it there or build with `NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build`
(origin only; the base path is added automatically).

`static-version/` contains the earlier plain HTML version for reference — delete it whenever you like.
