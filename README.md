# Minh Thanh Nguyen

[Portfolio](https://minhthanhnguyen.com) | [Backup 1](https://minhthanh.pages.dev) | [Backup 2](https://vietnamesium.pages.dev) | [Backup 3](https://vietnamesium.github.io) | [Development](docs/DEVELOPMENT.md) | [Operations](docs/OPERATIONS.md)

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
