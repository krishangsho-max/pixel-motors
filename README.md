# Pixel Motors

AI car design gallery for the Pixel Motors Facebook Page.
Live: https://pixelmotors.goodcars.online

- Static site in `public/` (Cloudflare Pages, served from cache)
- Vote API in `functions/api/` (Cloudflare Pages Functions)
- Votes stored in Cloudflare D1 (free tier), binding name `DB`
- One vote per visitor per round (HttpOnly cookie visitor ID); switching updates the vote
- Every design is AI-generated, a fan concept, not a real car, no official brand logos

## Change designs
Edit the `DESIGNS` list in `public/index.html` and the matching ID list in
`functions/api/_lib.js`, add images to `public/images/`, push to GitHub.
Cloudflare Pages redeploys automatically. For a new voting round, change
`ROUND` in `functions/api/_lib.js`.

## Setup (one time)
1. Cloudflare Pages project connected to this GitHub repo
   (build command: none, output directory: `public`)
2. D1 database created, `schema.sql` applied, bound to the Pages project as `DB`
3. Custom domain `pixelmotors.goodcars.online` added to the Pages project
