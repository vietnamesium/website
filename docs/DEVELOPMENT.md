# Developer rules

Use Node.js 24 and the pnpm version in `package.json`. Install pnpm directly. Do not use Bun or Corepack. Keep the root for entry points, required configuration and the license. Put supporting files in the directories below.

| To change | Edit |
| --- | --- |
| About, research or a route | `src/pages/` |
| Project text and figures | `src/content/projects/*.md` |
| Other projects and their images | `src/data/other-projects.ts` |
| Project fields | `src/content.config.ts` |
| Navigation, contact and profiles | `src/data/site.ts` |
| CV and shared research titles, roles, labs, dates and advisors | `src/data/cv.json` |
| Header, footer and CV layout | `src/components/` |
| Metadata and page shell | `src/layouts/Page.astro` |
| Tailwind and shared styles | `src/styles/site.css` |
| Original images | `assets/img/` |
| Browser and home screen icons | Keep the same transparent cube in `assets/public/favicon.ico` (16, 32, 48 and 64 px), `favicon.png` (64 px) and `apple-touch-icon.png` (180 px). Keep these at the site root for browsers that request icons directly. |
| Public research PDFs | `assets/public/research/` |
| CV heading and public résumé | `src/pages/cv.astro` links to `assets/public/cv/resume_minhthanhnguyen.pdf`. Remove the phone number and mask the email in the LaTeX source before compiling. |
| Coursework titles, course information and abstracts | `src/data/coursework.ts` |
| Coursework PDFs | `assets/public/coursework/<id>.pdf` |
| Art order, titles, dimensions, dates and alt text | `src/data/art.ts` |
| Blog titles, dates and post bodies | `src/content/blog/*.md` |
| Expanded art and project images | `src/components/ImageViewer.astro` |
| Original artwork images | `assets/img/art/` |
| Browser checks and timing | `tests/` |
| GitHub Actions | `ci/site.ts`, followed by `pnpm ci:generate` |

## Keep the first paint simple

Astro builds static documents. Vite uses Rolldown, Tailwind supplies styles and the React 19 integration enables the Oxc React Compiler. The existing React components render to HTML at build time. The compiler applies to client components. No page currently hydrates React.

- Put the complete text and links in HTML. Keep CSS inline. Self-host Quicksand through Fontsource and preload only the Latin variable font. Use system fonts as a fallback. Keep the main navigation centered and use native links.
- Keep JavaScript in the component and route that use it. Art and Projects use native popover buttons for navigation and a small Astro script for keyboard shortcuts and focus restoration. For interactive React components, use `client:visible` or `client:idle`. Keep a usable HTML fallback. Update the browser check for that route only and measure the change.
- Use Astro’s `Image` component with dimensions, descriptive alt text and responsive widths. Defer offscreen images. Keep the portrait asynchronous.
- Write inline LaTeX between single dollar signs. Put display equations between lines containing `$$`. The build converts both to native MathML. See [the wing calculation](../src/content/projects/lightweight-wing.md).

## Edit and test

Write concise first-person prose. Keep measured results, predictions and unfinished work distinct. Use the obfuscated contact from `src/data/site.ts`. Keep plain email addresses, phone numbers, credentials and private documents out of source and output.

Put public research PDFs in `assets/public/research/`. For a link on Research alone, set `pdf="/research/filename.pdf"` on its `ResearchEntry` in `src/pages/research.astro`. For a link on both Research and CV, set `pdf` on the matching entry in `src/data/cv.json`.

Add a Markdown file in `src/content/blog/` with `title` and `date` (YYYY-MM-DD) in the front matter. An optional `introduction` appears directly below the title. Write the post below the closing `---`. Each `##` heading automatically gets a link in the table of contents. The filename sets the URL. The blog lists posts newest first and uses the author name from `src/data/site.ts`.

Copy a project Markdown file to add a project. Its filename sets the URL. Set a unique order. Use the short description on the index and keep the full write-up and images on the detail page. The viewer shows the cover first, followed by figures in page order. Give every image a caption and alt text. Set `wide: true` for figures that need both columns. The index and sitemap use the collection. Add the matching GitHub Pages route as described in [operations](OPERATIONS.md).

```sh
pnpm exec playwright install chromium
pnpm build
pnpm test
```

The tests start a local preview of `dist/`. For timing, run `pnpm preview` and use `pnpm measure` in a second terminal. Pass a URL to measure a public deployment. The report gives medians from seven fresh browser contexts. Compare the same browser and viewport. Separate time to first byte from time to first contentful paint. Network timings vary and never block deployment.

Run `pnpm format` for Oxfmt or `pnpm lint` for Oxlint when useful. Neither runs in CI.

## Keep branches short

Use Conventional Commits. Keep `main` as the only long-lived branch. Push small changes directly to `main`. If a pull request helps, merge it promptly and delete the branch. GitHub deletes merged branches automatically. After a local merge, push `main` and delete the merged branch locally and on the remote. Never rewrite shared history for routine edits.
