# Portfolio: Sreekar Reddy Pindi

A static Next.js (App Router, strict TypeScript, plain CSS) site. No database, CMS, API keys or AI calls. Nothing has been deployed.

## Preview the finished build

In Terminal:

```bash
sh preview.command
```

Then open http://localhost:4173. It unpacks `site-build.tar.gz` into `out/` when `out/` is missing or older than the archive. It uses Node.js if installed, otherwise Python 3. Press Control-C to stop.

`site-build.tar.gz` is the build as delivered. After you edit anything, run `npm run build` to refresh `out/`.

## Develop, test, build

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # types, lint, logic tests, production build
npm run build      # writes the static site to /out
npm run preview    # serves /out
```

## Photos

| File | Used for |
| --- | --- |
| `originals/hero.png` | Home portrait and social preview |
| `originals/profile.png` | Round profile icon in the header (cropped and resized only) |
| `originals/covers/` | Medium cover images for two articles; the third is drawn in `art/multi-agent.svg` |
| `originals/about.jpg` (or `.png`, `.webp`) | About page. Until it exists, an SRP panel is shown |

Add or replace a file, then run `npm run build`. Photos are only resized and cropped. The hero crops in `scripts/images.mjs` are tuned to the current portrait; adjust them if you replace it. A larger original (2500 px wide or more) will look sharper on high-resolution screens.

## Editing content

| To change | Edit |
| --- | --- |
| Name, email, links, organisations, offers | `src/content/site.ts` |
| Solutions, their status and results | `src/content/solutions.ts` |
| Projects in the Work archive | `src/content/projects.ts` |
| Research records | `src/content/research.ts` |
| Articles | `src/content/writing.ts` |
| Baagupadu diagram | `src/content/baagupadu.ts` |

Publish a verified measure by adding it to a solution; the section appears on its own:

```ts
results: ["Median draft-to-approval time fell from X to Y (measured over N weeks)."],
```

Add an article by adding an object to the top of `articles` with `title`, `url`, `date`, `description`, `art`, and `home: true` for the home page.

## Email

The contact form is delivered by Web3Forms; see "Contact form" below. The visible email address is in `src/content/site.ts`.

## Deploying (after your review)

1. Read `REVIEW.local.md`.
2. Build with your real domain: `NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build`. This fills in canonical links, the sitemap and the social preview image.
3. Upload the contents of `out/` to any static host (Vercel, Netlify, Cloudflare Pages or your own server). For a host that builds from Git, use build command `npm run build` and output folder `out`, and commit `public/portraits/` (the originals stay private).

## Publication record

`src/content/research.ts` holds the paper's metadata. The citation formats, downloads and structured data are all generated from it, and `npm test` checks author order and file syntax. It follows the [Springer chapter page](https://link.springer.com/chapter/10.1007/978-3-032-46361-6_17) as read on 30 December 2026.

`public/orcid.svg` is the official ORCID iD icon, used unaltered. ORCID's [display guidelines](https://info.orcid.org/documentation/integration-guide/orcid-id-display-guidelines/) reserve this green icon for iDs collected through ORCID sign-in; this iD was typed in by hand.

## Motion

`HeroMotion.tsx` (mouse and scroll on the hero), `Showcase.tsx` (scroll-driven projects on screens at least 901 by 660 pixels) and `Motion.tsx` (section reveals). All of it is off under the system's reduced-motion setting. No animation library is used.

## Contact form

The form posts to [Web3Forms](https://web3forms.com/), which emails each enquiry to the address the access key was created with. The key is `formKey` in `src/content/site.ts`; it is public by design. "Copy brief" still works without the service. Automated tests replace the service with a stand-in, so they send no email.
