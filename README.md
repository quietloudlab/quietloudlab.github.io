# quietloudlab website review

Editable source for the review site, saved on `site-review-2026-12-08`.
This snapshot matches Sites version **95**, source commit
`d6535863488a156bacd7f0162a7581e9d76b06b8`, from December 8, 2026.

## Work locally

Use Node.js 22 and npm. In this checkout:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Changes to source files reload automatically.
The latest Practice exploration is at `/explorations/practice/`; the Lore
exploration is at `/explorations/lore/`.

## Where to edit

- `src/main.tsx`: routing, shared navigation, and existing page sections.
- `src/indexHome.tsx`: homepage.
- `src/studioPages.tsx`: studio pages, including the current Practice page.
- `src/alternativePages.tsx` and `src/alternativePages.css`: Practice exploration.
- `src/alternativeLore.tsx` and `src/alternativeLore.css`: Lore exploration.
- `src/workData.ts`, `src/work.tsx`, and `src/workGallery.tsx`: portfolio content and presentation.
- `public/images/`: site imagery.
- `src/metadata.ts`: page titles, descriptions, and canonical URLs.

## Check changes

```sh
npm run build
node --test tests/*.test.mjs
npm run preview
```

Build before running tests: the metadata tests inspect the generated HTML.

## Publishing

The GitHub Pages workflow runs only for pushes to `main`. Commits pushed to
`site-review-2026-12-08` do not publish the website. Keep ongoing edits on this
branch until a release is ready.

This is the review configuration: search indexing is disabled by default and
canonical URLs point to the review site. Production origin, indexing, and
custom-domain settings need review before a future launch. The Sites project
identity in `.openai/hosting.json` is retained; updating the hosted review also
requires a separate Sites publication.
