# Developer rules

Use Node.js 24 and the pnpm version in `package.json`. Install pnpm directly. Do not use Bun or Corepack. Keep the root for entry points, required configuration and the license. Put supporting files in the directories below.

| To change | Edit |
| --- | --- |
| About, research or a route | `src/pages/` |
| Project text and figures | `src/content/projects/*.md` |
| Project fields | `src/content.config.ts` |
| Navigation, contact and profiles | `src/data/site.ts` |
| CV | `src/data/cv.json` |
| Header, sidebar, footer and CV layout | `src/components/` |
| Metadata and page shell | `src/layouts/Page.astro` |
| Tailwind and shared styles | `src/styles/site.css` |
| Original images | `assets/img/` |
| Browser checks and timing | `tests/` |
| GitHub Actions | `ci/site.ts`, followed by `pnpm ci:generate` |

## Keep the first paint simple

Astro builds static documents. Vite uses Rolldown, Tailwind supplies styles and the React 19 integration enables the Oxc React Compiler. The existing React components render to HTML at build time. The compiler applies to client components. No page currently hydrates React.

- Put the complete text and links in HTML. Keep CSS inline and use system fonts. Native links and the Popover API handle navigation.
- For a feature that needs JavaScript, isolate the interactive part in its own component. Load it on the page that needs it with `client:visible` or `client:idle`. Keep a usable HTML fallback. Update the browser check for that route only and measure the change.
- Use Astro’s `Image` component with dimensions, descriptive alt text and responsive widths. Defer offscreen images. Keep the portrait asynchronous.
- Write inline LaTeX between single dollar signs. Put display equations between lines containing `$$`. The build converts both to native MathML. See [the wing calculation](../src/content/projects/lightweight-wing.md).

## Edit and test

Write concise first-person prose. Keep measured results, predictions and unfinished work distinct. Use the obfuscated contact from `src/data/site.ts`. Keep plain email addresses, phone numbers, credentials and private documents out of source and output.

Copy a project Markdown file to add a project. Its filename sets the URL. Set a unique order and update the cover, alt text and figures. The index, sidebar and sitemap use the collection. Add the matching GitHub Pages route as described in [operations](OPERATIONS.md).

```sh
pnpm exec playwright install chromium
pnpm build
pnpm test
```

The tests start a local preview of `dist/`. For timing, run `pnpm preview` and use `pnpm measure` in a second terminal. Pass a URL to measure a public deployment. The report gives medians from seven fresh browser contexts. Compare the same browser and viewport. Separate time to first byte from time to first contentful paint. Network timings vary and never block deployment.

Run `pnpm format` for Oxfmt or `pnpm lint` for Oxlint when useful. Neither runs in CI.

## Keep branches short

Use Conventional Commits. Keep `main` as the only long-lived branch. Push small changes directly to `main`. If a pull request helps, merge it promptly and delete the branch. GitHub deletes merged branches automatically. After a local merge, push `main` and delete the merged branch locally and on the remote. Never rewrite shared history for routine edits.
