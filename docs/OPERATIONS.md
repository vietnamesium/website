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

## Addresses

| Priority | Address | Hosting |
| --- | --- | --- |
| Primary | [minhthanhnguyen.com](https://minhthanhnguyen.com) | Custom domain for the `minhthanh` Cloudflare Pages project |
| Backup 1 | [minhthanh.pages.dev](https://minhthanh.pages.dev) | Direct address for the same deployment |
| Backup 2 | [vietnamesium.pages.dev](https://vietnamesium.pages.dev) | Separate Cloudflare Pages project |
| Backup 3 | [vietnamesium.github.io](https://vietnamesium.github.io) | Independent copy on GitHub Pages |

Share the first working address in this order during an outage. The backups serve pages directly and use the primary domain for canonical URLs. They do not switch automatically.

Cloudflare DNS proxies the apex CNAME to `minhthanh.pages.dev` and the `www` CNAME to the apex. The zone redirect rule sends HTTP and `www` traffic to the HTTPS primary, keeping the path and query. If the domain changes, update the Pages binding, DNS, redirect rule, Astro site URL, Playwright checks and repository links.

## Publish

Push to `main`. GitHub Actions builds Astro, runs the critical Playwright tests in Chrome and uploads the tested `dist/` directory as the `site` artifact. The deploy job sends that artifact to [production](https://minhthanhnguyen.com). Pull requests only build and test.

```sh
git push origin main
gh run list --workflow site.yml --limit 3
gh run watch --exit-status
SITE_URL=https://minhthanhnguyen.com pnpm test
SITE_URL=https://minhthanh.pages.dev pnpm test
```

Confirm that the deploy job ran. A skipped job can leave the workflow green. Use `gh run view --log-failed` to inspect failures.

## Refresh backups

Backup 1 updates with production. After verifying the primary, publish a tested build to both Cloudflare projects. Check that both deployment steps succeeded.

```sh
gh workflow run site.yml --ref main -f refresh_backup=true
gh run watch --exit-status
SITE_URL=https://vietnamesium.pages.dev pnpm test
```

For backup 3, pass the successful run ID from the preceding step to the [GitHub Pages repository](https://github.com/vietnamesium/vietnamesium.github.io). Its manual workflow deploys the same `site` artifact. Artifacts expire after seven days. If necessary, run the Cloudflare workflow again first.

```sh
gh workflow run backup.yml -R vietnamesium/vietnamesium.github.io -f run_id=RUN_ID
gh run watch -R vietnamesium/vietnamesium.github.io --exit-status
SITE_URL=https://vietnamesium.github.io pnpm test
```

## Hosting and recovery

The two Cloudflare sites use Pages Direct Upload in the Family account. Each uses production branch `main`. The deploy job uses the `cloudflare-pages` environment. Set the following values under [Actions settings](https://github.com/vietnamesium/website/settings/secrets/actions).

| Entry | Storage | Value |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Variable | Family account ID |
| `CLOUDFLARE_PROJECT_NAME` | Variable | `minhthanh` |
| `SITE_DEPLOY_ENABLED` | Variable | `true` |
| `CLOUDFLARE_API_TOKEN` | Secret | Pages Edit on the Family account |

To rotate the token, replace the secret, verify a deployment and revoke the superseded token. During an outage, share the backup link or roll back to a known good production deployment in Cloudflare. Revert the faulty change with `git revert <commit>` and push to `main`. Avoid releases from before the contact privacy fix.
