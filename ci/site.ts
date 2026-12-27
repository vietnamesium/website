import { and, command, eq, expr, format, gh, job, secret, workflow } from "@dedalus-labs/hollywood";

const publish = (project: string) => ({
  uses: "cloudflare/wrangler-action@953926a2e2182532811c01a25e53647d93bf07c0",
  with: {
    apiToken: secret("CLOUDFLARE_API_TOKEN"),
    accountId: expr("vars.CLOUDFLARE_ACCOUNT_ID"),
    wranglerVersion: "4.171.0",
    command: format("pages deploy _site --project-name={0} --branch=main", project),
  },
});

export const site = workflow(
  {
    name: "Build and deploy site",
    on: {
      push: { branches: ["main"] },
      pull_request: { branches: ["main"] },
      workflow_dispatch: {
        inputs: {
          refresh_backup: { type: "boolean", default: false, description: "Also publish this build to vietnamesium.pages.dev" },
        },
      },
    },
    permissions: { contents: "read" },
    concurrency: { group: gh.github.ref, "cancel-in-progress": true },
    jobs: {
      build: job({
        "runs-on": "ubuntu-24.04",
        env: { JEKYLL_ENV: "production" },
        steps: [
          { uses: "actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803" },
          {
            uses: "actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38",
            with: { "node-version": "24", cache: "npm" },
          },
          { name: "Install workflow tools", run: command({ file: "npm", args: ["ci"] }) },
          { name: "Check workflow types", run: command({ file: "npm", args: ["run", "typecheck"] }) },
          { name: "Check generated workflow", run: command({ file: "npm", args: ["run", "ci:check"] }) },
          {
            uses: "ruby/setup-ruby@dded702b094698505298fa97dd589e6cd7f0db38",
            with: { "ruby-version": "4.0", "bundler-cache": true },
          },
          { name: "Build site", run: command({ file: "npm", args: ["run", "build"] }) },
          { name: "Check site links and assets", run: command({ file: "npm", args: ["test"] }) },
          {
            uses: "actions/upload-artifact@ea165f8d65b6e75b540449e92b4886f43607fa02",
            with: { name: "site", path: "_site", "retention-days": 7 },
          },
        ],
      }),
      deploy: job({
        needs: ["build"],
        if: and(eq(gh.github.ref, "refs/heads/main"), eq(expr("vars.SITE_DEPLOY_ENABLED"), "true")),
        "runs-on": "ubuntu-24.04",
        environment: "cloudflare-pages",
        steps: [
          { uses: "actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803" },
          {
            uses: "actions/download-artifact@634f93cb2916e3fdff6788551b99b062d0335ce0",
            with: { name: "site", path: "_site" },
          },
          {
            name: "Deploy to Cloudflare Pages",
            ...publish(expr("vars.CLOUDFLARE_PROJECT_NAME")),
          },
          {
            name: "Refresh the Cloudflare backup",
            if: and(eq(gh.github.eventName, "workflow_dispatch"), expr("inputs.refresh_backup")),
            ...publish("vietnamesium"),
          },
        ],
      }),
    },
  },
  { filename: "site.yml" }
);
