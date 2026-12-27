# Portfolio operations

The source lives in [vietnamesium/website](https://github.com/vietnamesium/website). The [production site](https://minhthanh.pages.dev) and [backup](https://vietnamesium.pages.dev) are separate Cloudflare Pages projects. The [GitHub address](https://vietnamesium.github.io) forwards visitors to production.

## Start a checkout

Use Git 2.41 or later, Ruby 4.0, Bundler 4 and Node.js 24. Clone the repository to inherit its SHA-256 object format. Never initialize a SHA-1 repository and copy its Git metadata over the clone.

```sh
gh auth login --hostname github.com --git-protocol https --web --scopes workflow
gh auth setup-git --hostname github.com
git clone https://github.com/vietnamesium/website.git
cd website
git rev-parse --show-object-format
bundle install
npm ci
bundle exec jekyll serve
```

Open [the preview](http://localhost:4000). Restart Jekyll after changing configuration or Ruby plugins.

## Maintain content

| Change | Source |
| --- | --- |
| Biography and research | `_pages/about.md` and `_pages/research.md` |
| CV and profiles | `_data/cv.yml` and `_data/socials.yml` |
| Contact wording and site address | `contact_note` and `url` in `_config.yml` |
| Project cards | `_projects/*.md`, sorted by `importance` |
| Images | `assets/img/` and `image_sizes` in `_config.yml` |

Copy an existing project and change its filename, title, description, image and order. Introduce the work in a paragraph before the first image. Give each figure meaningful alternative text. On macOS, use `sips -g pixelWidth -g pixelHeight assets/img/wing.jpg` to find its dimensions. Record them as `[width, height]`.

Use Kramdown delimiters for both kinds of LaTeX. Leave a blank line around a display equation.

```markdown
The wing supported a load of $$F = 355\,\mathrm{lbf}$$.

$$
\frac{355}{95.5} \approx 3.72
$$
```

Jekyll writes the text, links and structured data into HTML. The portfolio hook keeps the local navigation script and loads MathJax only when a page contains equations. Add new interactive features to that hook only where needed. Verify the page with images and JavaScript disabled, then check the mobile menu and wing equations with JavaScript enabled.

## Check and publish

```sh
npm run typecheck
npm run ci:check
npm run lint:prettier
npm run lint:style-contract
JEKYLL_ENV=production npm run build
npm test
git diff --check
git status --short
```

For theme updates, run `bundle exec al-folio upgrade audit` and `bundle exec al-folio upgrade overrides audit`. Change workflows in `ci/site.ts` and regenerate them with `npm run ci:generate`.

```sh
git add _pages/about.md
git diff --cached
git commit -m "docs(about): update the biography"
git push origin main
gh run list --workflow site.yml --limit 3
gh run watch --exit-status
```

Both jobs must pass. A skipped deployment can leave the workflow green. Verify the [Actions run](https://github.com/vietnamesium/website/actions/workflows/site.yml), the homepage, the CV and the [wing calculation](https://minhthanh.pages.dev/projects/lightweight-wing/).

## Configure Cloudflare Pages

Use the Family account under Workers & Pages. Create a Direct Upload project with production branch `main`. Keep `baseurl` empty. Set `url` to the canonical HTTPS address without a trailing slash.

In [Actions settings](https://github.com/vietnamesium/website/settings/secrets/actions), configure these entries. Keep the token in the encrypted secret store.

| Name | Storage | Value |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Variable | Copy the account ID from Workers & Pages. |
| `CLOUDFLARE_PROJECT_NAME` | Variable | Use `minhthanh` for production or `vietnamesium` for the backup. |
| `CLOUDFLARE_API_TOKEN` | Secret | Use Cloudflare Pages Edit on the Family account only. |
| `SITE_DEPLOY_ENABLED` | Variable | Set to `true` after configuring the other entries. |

To rotate the token, create a replacement with the same limited permissions, replace the GitHub secret, verify one production run and revoke the old token. Avoid printing credentials in logs.

## Refresh the backup or roll back

Pushes to `main` update production. The backup keeps its last successful release. To publish one tested build to both projects, run the workflow on `main` with the backup option enabled.

```sh
gh workflow run site.yml --ref main -f refresh_backup=true
gh run list --workflow site.yml --event workflow_dispatch --limit 1
```

Confirm that both deployment steps succeeded and check the [backup](https://vietnamesium.pages.dev). The backup uses production URLs for search engines and relative links for navigation.

For a failed build, run `gh run view --log-failed`. For a skipped deploy, check the branch and enable flag. For authorization errors, check the project, account and token scope.

For an urgent rollback, select a previously successful production deployment in Cloudflare and choose Rollback. Revert the faulty commit on main with `git revert <commit>` and push the revert. Avoid releases from before the contact privacy fix.

## Switch addresses

During an outage, share the backup link. To move production, update the GitHub project variable, change `url`, push to main and verify the new site before changing any redirects. Keep the old host active until cached links have expired.

The forwarding repository is [vietnamesium/vietnamesium.github.io](https://github.com/vietnamesium/vietnamesium.github.io). GitHub Pages builds the root of its `main` branch with Jekyll. Set `destination_url` in that repository’s `_config.yml` when switching hosts. Keep the HTTPS origin free of paths and trailing slashes. Never point it back to the forwarding address.

For each new route, copy `research/index.html` to the matching directory and update its permalink. The shared layout preserves the path, query and fragment in browsers with JavaScript. Each listed route also has a plain HTML redirect. The custom 404 page forwards unlisted paths with JavaScript. Check the root and a deep link after deployment.

To serve the actual site from GitHub Pages, build with the GitHub URL and an empty base path. Publish the contents of `_site/` with a `.nojekyll` file to the root of the forwarding repository, replacing the Jekyll configuration, layouts and redirect pages. Keep the previous commit for rollback. Never upload the source checkout as the built site.
