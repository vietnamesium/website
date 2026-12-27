import { and, command, eq, expr, format, gh, job, secret, workflow } from "@dedalus-labs/hollywood";

const setup = [
  { uses: "actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803" },
  {
    uses: "actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38",
    with: { "node-version": "24" },
  },
  { uses: "pnpm/action-setup@73e46992e05b19abd31f2f3c20e0e7370d762115" },
];

const publish = (project: string) => ({
  uses: "cloudflare/wrangler-action@953926a2e2182532811c01a25e53647d93bf07c0",
  with: {
    apiToken: secret("CLOUDFLARE_API_TOKEN"),
    accountId: expr("vars.CLOUDFLARE_ACCOUNT_ID"),
    packageManager: "pnpm",
    wranglerVersion: "4.171.0",
    command: format("pages deploy dist --project-name={0} --branch=main", project),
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
          refresh_backup: {
            type: "boolean",
            default: false,
            description: "Also publish this build to vietnamesium.pages.dev",
          },
        },
      },
    },
    permissions: { contents: "read" },
    concurrency: { group: gh.github.ref, "cancel-in-progress": true },
    jobs: {
      build: job({
        "runs-on": "ubuntu-24.04",
        steps: [
          ...setup,
          { run: command({ file: "pnpm", args: ["install", "--frozen-lockfile"] }) },
          { run: command({ file: "pnpm", args: ["build"] }) },
          {
            name: "Playwright smoke tests",
            env: { PLAYWRIGHT_CHANNEL: "chrome" },
            run: command({ file: "pnpm", args: ["test", "--grep", "@smoke"] }),
          },
          {
            uses: "actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9",
            with: { name: "site", path: "dist", "retention-days": 7 },
          },
        ],
      }),
      deploy: job({
        needs: ["build"],
        if: and(eq(gh.github.ref, "refs/heads/main"), eq(expr("vars.SITE_DEPLOY_ENABLED"), "true")),
        "runs-on": "ubuntu-24.04",
        environment: "cloudflare-pages",
        steps: [
          ...setup,
          {
            uses: "actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333",
            with: { name: "site", path: "dist" },
          },
          { name: "Deploy to Cloudflare Pages", ...publish(expr("vars.CLOUDFLARE_PROJECT_NAME")) },
          {
            name: "Refresh the Cloudflare backup",
            if: and(eq(gh.github.eventName, "workflow_dispatch"), expr("inputs.refresh_backup")),
            ...publish("vietnamesium"),
          },
        ],
      }),
    },
  },
  { filename: "site.yml" },
);
