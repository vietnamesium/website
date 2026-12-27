import { expect, test } from "@playwright/test";
import cv from "../src/data/cv.json" with { type: "json" };
const site = "https://minhthanhnguyen.com";

test("The homepage is readable without images or executable scripts", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (r) => {
    if (["script", "stylesheet", "font"].includes(r.resourceType())) requests.push(r.url());
  });
  await page.route("**/*", (route) =>
    route.request().resourceType() === "image" ? route.abort() : route.continue(),
  );
  await page.goto("/");
  const title = page.getByRole("heading", { level: 1 });
  await expect(title).toHaveText(cv.name);
  await expect(title).toHaveCSS("font-weight", "300");
  await expect(title.locator("b,strong")).toHaveCount(0);
  await expect(page.locator(".bio p").first()).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link")).toHaveText([
    "ABOUT",
    "RESEARCH",
    "PROJECTS",
    "CV",
  ]);
  const profiles = page.getByRole("navigation", { name: "Profiles" });
  await expect(profiles.getByRole("link")).toHaveText(["GitHub", "LinkedIn"]);
  await expect(profiles.getByText("GitHub")).toHaveAttribute(
    "href",
    "https://github.com/vietnamesium",
  );
  await expect(profiles.getByText("LinkedIn")).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/minhthanhxnguyen",
  );
  await expect(page.locator("footer")).toContainText("©");
  expect(requests).toEqual([]);
});

test.describe("Static portfolio", { tag: "@smoke" }, () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });

  test("The mobile menu works with the keyboard and opens the wing calculation", async ({
    page,
  }) => {
    await page.goto("/");
    const opener = page.getByRole("button", { name: "Open site menu" });
    const menu = page.getByRole("complementary", { name: "Site menu" });
    await opener.press("Enter");
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await opener.click();
    await menu.getByRole("link", { name: "Lightweight wing" }).click();
    await expect(page).toHaveURL(/\/projects\/lightweight-wing\/$/);
    await expect(page.locator("math:not([display])")).toBeVisible();
    await expect(page.locator("math[display=block] mfrac")).toHaveCount(2);
    await expect(page.locator("math[display=block]")).toContainText("3.72");
  });

  test("Public routes, assets, CV and private contact details", async ({ page, request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const routes = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => {
      const url = new URL(m[1]);
      expect(url.origin).toBe(site);
      return url.pathname;
    });
    expect(routes).toEqual(
      expect.arrayContaining([
        "/",
        "/cv/",
        "/research/",
        "/projects/",
        "/projects/lightweight-wing/",
      ]),
    );
    const targets = new Set<string>();
    const anchors = new Set<string>();
    for (const path of routes) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      expect(await response!.text()).not.toMatch(/mailto:|[\w.+-]+@princeton\.edu/i);
      await expect(page.locator("main h1")).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new URL(path, site).href,
      );
      await expect(
        page.locator('script:not([type="application/ld+json"]),astro-island'),
      ).toHaveCount(0);
      const data = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        ids: Array.from(document.querySelectorAll("[id]"), (n) => n.id),
        local: Array.from(document.links)
          .filter((a) => a.origin === location.origin)
          .map((a) => a.pathname + a.hash),
      }));
      expect(data.width, path).toBeLessThanOrEqual(360);
      data.ids.forEach((id) => targets.add(path + "#" + id));
      data.local.forEach((link) => anchors.add(link));
      for (const image of await page.locator("main img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((img: HTMLImageElement) => img.decode());
        expect(
          await image.evaluate(
            (img: HTMLImageElement) => img.naturalWidth > 0 && !!img.width && !!img.height,
          ),
        ).toBe(true);
      }
      if (path === "/cv/") {
        const text = await page.locator("main").innerText();
        for (const section of Object.keys(cv.sections)) expect(text).toContain(section);
        for (const item of cv.sections.Experience) expect(text).toContain(item.company);
      }
    }
    for (const link of anchors)
      expect(targets.has(link) || routes.includes(link), link).toBeTruthy();
  });
});
