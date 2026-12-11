# SAKIB — Personal Portfolio

This is a self-contained source export of the portfolio project, including the supplied poster, six archive artworks, and opening video. It contains no Git history or dependencies.

## Run locally

Install Node.js and pnpm, then run:

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

Create a production build with `pnpm run build`. The site uses the independent paths listed in `public/manus-routes.json`; production hosting should be configured to serve the Vite application shell for those paths.

The archive entries and contact methods remain empty for Sakib to fill with verified content.
