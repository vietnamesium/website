# Minh Thanh Nguyen

Personal engineering portfolio built from [al-folio](https://github.com/alshedivat/al-folio), with a [Hollywood](https://github.com/dedalus-labs/hollywood) build and Cloudflare Pages deployment workflow.

**The repository is private. Publishing is disabled until the Cloudflare account is connected.**

## Everyday updates

Once hosting is connected, no terminal is needed:

1. Open the file below on GitHub and click the pencil to edit.
2. Make the change and choose **Commit changes** on main.
3. Open **Actions → Build and deploy site**. A green run means the update is published.

| Content                | File                                    |
| ---------------------- | --------------------------------------- |
| Biography and portrait | _pages/about.md and assets/img/minh.jpg |
| Research               | _pages/research.md                      |
| CV                     | _data/cv.yml                            |
| Projects               | _projects/*.md                          |
| Email and social links | _data/socials.yml                       |

To add a project, copy an existing project Markdown file, change its title and description, and upload its images to assets/img. The importance field controls card order.

The initial content and images come from Minh's résumé and November 2026 engineering portfolio. The source PDFs are not published, and the site omits his phone number. The portfolio's precise transfer-tray percentages take precedence over the rounded résumé figures. CrabBot's travel distance is explicitly a prediction.

## Writing LaTeX equations

In a Markdown page or project, put `$$` around inline math. For a centered equation, put each `$$` on its own line and leave a blank line before and after the block.

```markdown
The wing supported a load of $$F_{\mathrm{test}} = 355\,\mathrm{lbf}$$.

$$
\frac{F_{\mathrm{test}}}{F_{\mathrm{required}}}
= \frac{355}{95.5} \approx 3.72
$$
```

Kramdown converts the delimiters for MathJax. No extra scripts or page settings are needed. See [the wing project](_projects/lightweight-wing.md) for both forms. Use backticks to show the source literally. If a formula contains Liquid syntax such as `{{`, wrap it in `{% raw %}` and `{% endraw %}`.

## One-time hosting setup

Windsor can help with these steps after Minh creates a Cloudflare account. This is a static website; no database, server, Workers Functions, or paid hosting plan is needed within the services' free allowances.

1. In Cloudflare **Workers & Pages**, create a **Pages Direct Upload** project with a unique name. Use main as its production branch. Do not upload anything yet.
2. Copy its account ID, project name, and production address.
3. In _config.yml, set url to the production address, such as https://your-project.pages.dev. Leave baseurl empty.
4. Create a Cloudflare API token with **Account → Cloudflare Pages → Edit**, restricted to Minh's account. Keep this token private.
5. As repository owner, open GitHub **Settings → Secrets and variables → Actions**. Add a secret named **CLOUDFLARE_API_TOKEN**. Add variables named **CLOUDFLARE_ACCOUNT_ID** and **CLOUDFLARE_PROJECT_NAME**.
6. When ready to publish, add the variable **SITE_DEPLOY_ENABLED** with the value **true**.
7. Open **Actions → Build and deploy site → Run workflow**, select main, and run it. Confirm both build and deploy are green, then open the Cloudflare production address.

Until step 6, pushes only build and check the site; the deploy job is skipped. The build can be downloaded as the private **site** artifact in its GitHub Actions run. A green build with a skipped deploy does not mean the site is published.

Cloudflare Pages serves the finished files through its global network. The website will be public even though this repository stays private. GitHub Actions usage is subject to the account's included minutes.

See [Cloudflare's official setup guide](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/) for account and token screenshots.

## Local preview (optional)

Install Ruby 4.0, Bundler, and Node.js 24, then run:

    bundle install
    npm ci
    bundle exec jekyll serve

Open http://localhost:4000/.

Before pushing code changes:

    npm run typecheck
    npm run ci:check
    npm run lint:prettier
    JEKYLL_ENV=production npm run build
    npm test

The site check verifies internal links, assets, rendered CV entries, and exclusion of development files.

## Workflow maintenance

Edit ci/site.ts, then run:

    npm run ci:generate

Commit both the TypeScript source and generated .github/workflows/site.yml. Hollywood validates the generated GitHub workflow, and CI checks that it matches its source.

Pull requests build and validate without deploying. After publishing is enabled, pushes to main and manual runs on main deploy only after the build passes. The deployment uploads that exact build artifact.

The theme runtime lives in versioned al-folio gems. Keep Gemfile and the plugin list in _config.yml aligned. See the upstream guides in docs/ for theme features. This site has no local theme overrides.

Original template attribution and its MIT license are retained in LICENSE.
