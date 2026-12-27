# Minh Thanh Nguyen

[Portfolio](https://minhthanh.pages.dev) | [Backup](https://vietnamesium.pages.dev) | [Operations guide](docs/OPERATIONS.md)

## Preview

Use Ruby 4.0, Bundler 4 and Node.js 24.

```sh
bundle install
npm ci
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000).

## Publish

```sh
JEKYLL_ENV=production npm run build && npm test
git push origin main
gh run watch --exit-status
```

GitHub Actions builds and checks the site before publishing it to Cloudflare Pages.
