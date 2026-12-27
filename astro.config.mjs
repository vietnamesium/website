import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { unified } from "@astrojs/markdown-remark";
import tailwind from "@tailwindcss/vite";
import math from "remark-math";
import katex from "rehype-katex";

export default defineConfig({
  site: "https://minhthanh.pages.dev",
  output: "static",
  trailingSlash: "always",
  build: { inlineStylesheets: "always" },
  integrations: [react({ compiler: true })],
  vite: { plugins: [tailwind()] },
  markdown: {
    processor: unified({
      remarkPlugins: [math],
      rehypePlugins: [[katex, { output: "mathml", strict: "error" }]],
    }),
  },
});
