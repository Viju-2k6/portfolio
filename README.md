# John Vijulan Vinoth Kumar — Portfolio

Personal portfolio site built with **TanStack Start (React + TypeScript)** and **Tailwind CSS v4**.

## Stack
- React 19 + TypeScript
- TanStack Start v1 (file-based routing, SSR-ready)
- Tailwind CSS v4 with semantic design tokens (`src/styles.css`)
- Lucide icons

## Run locally
```bash
bun install
bun dev
```

## Customize
- **Content**: edit `src/routes/index.tsx` — projects, experience, skills are typed arrays at the top of the file.
- **Theme**: tweak the `oklch` tokens in `src/styles.css` (`:root` block) — colors, gradients, shadows are all centralized.
- **Resume PDF**: replace `public/John_Vijulan_Vinoth_Kumar_Resume.pdf`.
- **Images**: replace files in `src/assets/` (hero + project thumbnails).

## Deploy
The project targets edge runtimes (Cloudflare Workers by default via TanStack Start). Vercel and Netlify adapters are also supported — see TanStack Start docs.

## Accessibility
- Semantic landmarks (`<main>`, `<header>`, `<nav>`, `<section>`, `<footer>`)
- Color tokens meet WCAG AA contrast on the dark theme
- All images carry meaningful `alt` text
- Tab filters use `role="tab"` + `aria-selected`
- Smooth scroll + visible focus rings inherited from defaults
