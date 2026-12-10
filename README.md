# shanepark.github.io

Shane Park's portfolio, plus the landing, support, privacy-policy and
license pages for his iOS apps. Built with [Astro](https://astro.build) and
deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to
`main`.

```sh
npm install
npm run dev     # local preview
npm run build   # static site in dist/
```

## Layout

| Published path | Source |
| --- | --- |
| `/` | `src/pages/index.astro`: project grid and previews from `src/data/projects.ts` |
| `/projects/<id>.html` | `src/pages/projects/[id].astro`: detail page for each project with a public link |
| `/lulu/` | `src/pages/lulu/index.astro`: Lulu’s Little Adventures (루루 어드벤처) landing page |
| `/lulu/support.html`, `privacy.html`, `licenses.html` | `src/pages/lulu/*.astro` with page bodies in `src/content/lulu/` |
| `/dalbitland/` | `src/pages/dalbitland/index.astro`: dalbitLand (달빛랜드) landing page |
| `/dalbitland/support.html`, `privacy.html` | `src/pages/dalbitland/*.astro` with page bodies in `src/content/dalbitland/` |
| `/dalbitland-support/*.html` | Redirects to the pages above (`redirects` in `astro.config.mjs`) |

App Store Connect links to the support and privacy URLs, so keep published
paths stable. `build.format: 'preserve'` in `astro.config.mjs` keeps the
`.html` file names.

## Adding an app

1. Add its icon and artwork under `src/assets/<app>/` and an entry to
   `src/data/apps.ts`, then list it in `src/data/projects.ts`.
2. Create `src/pages/<app>/index.astro` from an existing landing page, with
   app-specific colors in a `theme-<app>` class (see `src/styles/dalbit.css`).
3. Once the app is live, set `appStoreUrl` in `src/data/apps.ts` to replace
   the "Coming soon" badge with a download link.

Every visible string is bilingual: use `<T en="…" ko="…" />`. The language
follows `?lang=`, then the visitor's last choice, then the browser.

## Adding a project

Add an entry and its assets under `src/assets/projects/<id>/` to
`src/data/projects.ts`. Clicking a project's icon on the home page shows it in the
preview banner. From there, projects with their own landing page (`links.page`) link
to it; other projects with a public link (site, App Store, GitHub or package) link to
a detail page.

## Site icon

The site icon (`public/favicon.png`, `favicon.ico`, `apple-touch-icon.png`) is made
from the tech blog's planet icon (`src/assets/home/blog-icon.webp`).
