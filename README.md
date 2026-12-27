# Minh Thanh Nguyen

[Portfolio](https://minhthanh.pages.dev) | [Backup](https://vietnamesium.pages.dev) | [Development](docs/DEVELOPMENT.md) | [Operations](docs/OPERATIONS.md)

Use Node.js 24 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321). To check the static site and publish, run the following commands from `main`.

```sh
pnpm exec playwright install chromium
pnpm build && pnpm test
git push origin main
```
