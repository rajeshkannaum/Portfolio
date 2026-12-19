# Rajesh — Full Stack Developer Portfolio

Cinematic personal portfolio built with Next.js (static export), React, TypeScript, Tailwind CSS, GSAP, Motion (Framer Motion) and React Three Fiber.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run preview    # serve ./out
```

## Edit content

All text lives in [`src/lib/data.ts`](src/lib/data.ts): profile, about, stats, skills, projects, journey and certifications.

- **Project screenshot:** put the image in `src/assets/`, import it at the top of `data.ts`, and set `screenshot` on that project. Until then a designed cover is shown.
- **Live demo / key contributions:** set `liveUrl` or `contributions` on a project; the button and list appear automatically.
- **Resume:** replace the PDF in `public/` and update `profile.resume`.

## Structure

```
src/app/            layout (SEO, fonts), page, 404, icon, OG image
src/components/
  chrome/           preloader, header, cursor, scroll progress
  hero/             hero section + lazy-loaded WebGL scene
  sections/         about, tech stack, projects, journey, contact
  ui/               shared pieces (headings, reveals, buttons, icons)
src/lib/            content, GSAP setup, helpers
public/             resume, Google Search Console file
legacy/             the previous static HTML version (not deployed)
```

## Deploy (GitHub Pages)

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The base path (`/Portfolio`) is set automatically; it also works if a custom domain is added later.
