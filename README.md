# patrickmcmichael.org

[![Deploy](https://github.com/Saturn/patrickmcmichael.org/actions/workflows/deploy.yml/badge.svg)](https://github.com/Saturn/patrickmcmichael.org/actions/workflows/deploy.yml)

Personal website and blog of Patrick McMichael, live at [patrickmcmichael.org](https://patrickmcmichael.org).

Built with [Astro](https://astro.build): Markdown and MDX posts, [Preact](https://preactjs.com) for interactive components, and [Expressive Code](https://expressive-code.com) for code blocks.

## Development

Needs Node 22+ and pnpm (via Corepack).

```sh
pnpm install
pnpm dev       # local dev server at http://localhost:4321
pnpm build     # production build into dist/
pnpm preview   # serve the production build locally
```

Posts live in `src/content/blog/<slug>/index.md` (or `.mdx`). Set `draft: true` in a post's frontmatter to show it in `pnpm dev` but leave it out of builds and the RSS feed.

If code blocks look unstyled after changing the Expressive Code settings in `astro.config.mjs`, clear Astro's content cache with `pnpm astro sync --force`.

## Deployment

GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) builds every pull request into `master`, and builds and deploys to GitHub Pages when changes land on `master`.
