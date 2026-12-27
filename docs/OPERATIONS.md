# Portfolio operations

[Source](https://github.com/vietnamesium/website) | [Actions](https://github.com/vietnamesium/website/actions/workflows/site.yml) | [Developer rules](DEVELOPMENT.md)

Use a fresh clone so that Git inherits the repository’s SHA-256 format.

```sh
git clone https://github.com/vietnamesium/website.git
cd website
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm build && pnpm test
```

## Publish

Push to `main`. GitHub Actions builds Astro, runs the critical Playwright tests in Chrome and uploads the tested `dist/` directory as the `site` artifact. The deploy job sends that artifact to [production](https://minhthanh.pages.dev). Pull requests only build and test.

```sh
git push origin main
gh run list --workflow site.yml --limit 3
gh run watch --exit-status
SITE_URL=https://minhthanh.pages.dev pnpm test
```

Confirm that the deploy job ran. A skipped job can leave the workflow green. Use `gh run view --log-failed` to inspect failures.

## Refresh the backup

The [backup](https://vietnamesium.pages.dev) holds a known good release. After verifying production, run the workflow with the backup option. It publishes the same artifact to both Cloudflare projects. Check both deployment steps before testing the backup.

```sh
gh workflow run site.yml --ref main -f refresh_backup=true
gh run watch --exit-status
SITE_URL=https://vietnamesium.pages.dev pnpm test
```

## Hosting and recovery

Both sites are Cloudflare Pages Direct Upload projects in the Family account. Each uses production branch `main`. The deploy job uses the `cloudflare-pages` environment. Set the following values under [Actions settings](https://github.com/vietnamesium/website/settings/secrets/actions).

| Entry | Storage | Value |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Variable | Family account ID |
| `CLOUDFLARE_PROJECT_NAME` | Variable | `minhthanh` |
| `SITE_DEPLOY_ENABLED` | Variable | `true` |
| `CLOUDFLARE_API_TOKEN` | Secret | Pages Edit on the Family account |

To rotate the token, replace the secret, verify a deployment and revoke the superseded token. During an outage, share the backup link or roll back to a known good production deployment in Cloudflare. Revert the faulty change with `git revert <commit>` and push to `main`. Avoid releases from before the contact privacy fix.

## GitHub Pages

[The GitHub address](https://vietnamesium.github.io) forwards to production. The [forwarding repository](https://github.com/vietnamesium/vietnamesium.github.io) uses GitHub Pages from the root of `main`. Its small Jekyll layout supports HTML refresh and preserves paths, query strings and fragments when JavaScript is enabled.

For a new path, copy `research/index.html` in the forwarding repository to the corresponding directory and change its permalink. Check the root and the deep link with JavaScript disabled.

To change primary hosts, deploy and check the new target first. Update the project variable, `site` in `astro.config.mjs`, the canonical URL in the Playwright test, documentation and the forwarding repository’s `destination_url`. Keep both Cloudflare sites available during the switch.
