# Sanchit's portfolio

The 2026 rebuild of [sanchit0496.github.io](https://sanchit0496.github.io). Built with Next.js (App Router), TypeScript and Tailwind CSS, exported as static HTML.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Edit the content

All text, links and numbers live in `src/data/profile.ts`. Components only render that data.

## Deploy to GitHub Pages

1. Replace the contents of the `sanchit0496.github.io` repository with this project and push.
2. In the repository, open Settings, then Pages, and set Source to "GitHub Actions".
3. `.github/workflows/deploy.yml` builds and publishes on every push to `master` or `main`.

## Structure

```
src/data/profile.ts     content
src/app/page.tsx        page sections
src/app/globals.css     colour tokens (light and dark), fonts, motion
src/components/         Header (mobile menu), Hero, Section, FeaturedCard (cards + details panel),
                        Testimonials (slideshow),
                        RepoStars (live GitHub star counts)
public/app-ads.txt      carried over from the old site
```
