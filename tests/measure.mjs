import { chromium } from "@playwright/test";
const url = process.argv[2] || "http://127.0.0.1:4321/";
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || undefined });
const samples = [];
try {
  for (let run = 0; run < 7; run++) {
    const page = await browser.newPage({ viewport: { width: 1360, height: 920 } });
    await page.addInitScript(() => {
      window.paintMetrics = { lcp: 0, cls: 0 };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.paintMetrics.lcp = entry.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          if (!entry.hadRecentInput) window.paintMetrics.cls += entry.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    const response = await page.goto(url);
    if (!response?.ok()) throw new Error("Could not load " + url);
    await page.waitForFunction(
      () =>
        performance.getEntriesByName("first-contentful-paint").length > 0 &&
        [...document.images].every(
          (img) => img.getBoundingClientRect().top >= innerHeight || img.naturalWidth > 0,
        ),
    );
    await page.waitForLoadState("networkidle");
    samples.push(
      await page.evaluate(() => {
        const nav = performance.getEntriesByType("navigation")[0];
        const resources = performance.getEntriesByType("resource");
        const fcp = performance.getEntriesByName("first-contentful-paint")[0].startTime;
        return {
          ttfb: nav.responseStart,
          fcp,
          afterFirstByte: fcp - nav.responseStart,
          ...window.paintMetrics,
          htmlBytes: nav.encodedBodySize,
          totalBytes: resources.reduce((n, r) => n + r.encodedBodySize, nav.encodedBodySize),
          scripts: resources.filter((r) => r.initiatorType === "script").length,
          css: document.querySelectorAll("link[rel=stylesheet]").length,
        };
      }),
    );
    await page.close();
  }
  const medians = Object.fromEntries(
    Object.keys(samples[0]).map((key) => [
      key,
      +samples
        .map((s) => s[key])
        .sort((a, b) => a - b)[3]
        .toFixed(2),
    ]),
  );
  console.log(JSON.stringify({ url, chrome: browser.version(), medians, samples }, null, 2));
} finally {
  await browser.close();
}
