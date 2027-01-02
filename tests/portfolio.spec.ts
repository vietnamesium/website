import { expect, test } from "@playwright/test";
import { coursework } from "../src/data/coursework";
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
    "COURSEWORK",
    "BLOG",
    "ART",
    "CV",
  ]);
  await expect(page.locator('script[type="application/ld+json"]')).not.toContainText("github.com");
  const fontURL = await page
    .locator('link[rel="preload"][as="font"]')
    .evaluate((link: HTMLLinkElement) => link.href);
  expect(new URL(fontURL).origin).toBe(new URL(page.url()).origin);
  expect(requests).toEqual([fontURL]);
  await expect(title).toHaveCSS("font-family", /Quicksand/);
  const families = await page.evaluate(async () => {
    const fonts = await document.fonts.ready;
    return Array.from(fonts)
      .filter((font) => font.status === "loaded")
      .map((font) => font.family);
  });
  expect(families).toEqual(["Quicksand Variable"]);
});

test("Arrow keys cycle through paintings and closing returns to the starting thumbnail", async ({
  page,
}) => {
  await page.goto("/art/");
  const first = page.locator(".image-preview").first();
  await expect(first.locator("img")).toHaveCSS("outline-width", "2px");
  await first.press("Enter");
  const viewer = page.getByRole("dialog");
  const painting = viewer.getByRole("img");
  await expect(viewer).toHaveAccessibleName("Princeton University Chapel");
  await expect(painting).toHaveCSS("outline-style", "none");
  await page.keyboard.press("ArrowLeft");
  await expect(viewer).toHaveAccessibleName("Self-Portrait");
  await expect(painting).toHaveCSS("outline-style", "none");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).toHaveAccessibleName("Princeton University Chapel");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).toHaveAccessibleName("Toledo 1: Puente de San Martín");
  await expect(painting).toHaveCSS("outline-style", "none");
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
  await expect(first).toBeFocused();
});

test("Project arrow keys include the cover and return focus to the original image", async ({
  page,
}) => {
  await page.goto("/projects/crabbot/");
  const firstFigure = page.locator(".image-preview").nth(1);
  await firstFigure.press("Enter");
  const viewer = page.getByRole("dialog", { name: "CrabBot" });
  await expect(viewer.getByRole("img")).toHaveCSS("outline-width", "2px");
  await expect(viewer).toHaveAccessibleDescription("Our first CAD model (v1).");
  await page.keyboard.press("ArrowLeft");
  await expect(viewer.getByRole("img")).toHaveAccessibleName(
    (await page.locator(".project-cover img").getAttribute("alt"))!,
  );
  await page.keyboard.press("ArrowLeft");
  await expect(viewer).toHaveAccessibleDescription("The physical prototype of CrabBot v2.");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(firstFigure).toBeFocused();
});

test.describe("Static portfolio", { tag: "@smoke" }, () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });

  test("Centered navigation leads to the wing calculation by keyboard", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(page.locator("body > header :is(button, aside)")).toHaveCount(0);
    const links = nav.getByRole("link");
    for (const width of [1280, 320, 360]) {
      await page.setViewportSize({ width, height: 800 });
      const first = (await links.first().boundingBox())!;
      const last = (await links.last().boundingBox())!;
      expect(first.y).toBe(last.y);
      expect(first.x).toBeGreaterThan(0);
      expect(Math.abs(first.x - (width - last.x - last.width))).toBeLessThan(1);
    }
    await nav.getByRole("link", { name: "PROJECTS" }).press("Enter");
    await page.getByRole("link", { name: /Lightweight wing/ }).press("Enter");
    await expect(page).toHaveURL(/\/projects\/lightweight-wing\/$/);
    await expect(nav.getByRole("link", { name: "PROJECTS" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    await expect(page.locator("math:not([display])")).toBeVisible();
    await expect(page.locator("math[display=block] mfrac")).toHaveCount(2);
    await expect(page.locator("math[display=block]")).toContainText("3.72");
  });

  test("The blog links to a dated post and back without JavaScript", async ({ page }) => {
    const title = "Converting Waste Heat into Usable Electricity";
    const blog = page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "BLOG" });
    await page.goto("/");
    await blog.click();
    await expect(blog).toHaveAttribute("aria-current", "page");
    const post = page.getByRole("article").filter({ hasText: title });
    await expect(post.locator('[rel="author"]')).toHaveText(cv.name);
    await expect(post.locator("time")).toHaveText("January 1, 2027");
    await post.getByRole("link", { name: title }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(blog).toHaveAttribute("aria-current", "location");
    await expect(post.locator('[rel="author"]')).toHaveText(cv.name);
    await expect(post.locator("time")).toHaveAttribute("datetime", "2027-01-01");
    await expect(post.locator("h1 + p")).toContainText(
      "Can we work against this direction and turn waste heat back into electricity?",
    );
    await expect(post.locator("h1 + p + p")).toContainText(
      "a boiler uses the heat to produce steam, the steam drives the turbine, and the turbine spins a generator.",
    );
    await expect(post.locator("h1 + p + p strong")).toHaveText("60% of the energy");
    const sections = [
      "Underlying Principles",
      "The Thermoelectric Generator",
      "Improving Efficiency",
    ];
    await expect(post.getByRole("heading", { level: 2 })).toHaveText(sections);
    const contents = post.getByRole("navigation", { name: "Table of contents" });
    await expect(contents.getByRole("link")).toHaveText(sections);
    const target = post.locator("h2:target");
    for (const name of sections) {
      await contents.getByRole("link", { name }).click();
      await expect(target).toHaveText(name);
      await expect(target).toBeInViewport();
      expect((await target.boundingBox())!.y).toBeLessThan(50);
    }
    await page.reload();
    await expect(target).toHaveText("Improving Efficiency");
    await expect(target).toBeInViewport();
    await page.getByRole("link", { name: "All posts" }).click();
    await expect(page).toHaveURL(/\/blog\/$/);
  });

  test("Art expands in place and loads the selected painting on demand", async ({ page }) => {
    const requests = new Set<string>();
    page.on("request", (request) => requests.add(request.url()));
    await page.setViewportSize({ width: 1100, height: 850 });
    await page.goto("/art/");
    const previews = page.locator(".image-preview");
    const first = previews.first();
    const top = async (i: number) =>
      previews.nth(i).evaluate((el) => el.getBoundingClientRect().top);
    expect(await top(0)).toEqual(await top(1));
    expect(await top(2)).toBeGreaterThan(await top(0));

    const full = await page
      .locator("figure a")
      .first()
      .evaluate((a: HTMLAnchorElement) => a.href);
    expect(requests.has(full)).toBe(false);
    const image = page.waitForResponse(full);
    await first.click();
    const viewer = page.getByRole("dialog", { name: "Princeton University Chapel" });
    await expect(viewer).toBeVisible();
    await expect(viewer.getByRole("heading")).toHaveText("Princeton University Chapel");
    await expect(viewer).toHaveAccessibleDescription("12″ × 16″ Oil on Canvas, 2024");
    await expect(viewer.locator(".image-label")).toHaveCSS("text-align", "center");
    expect((await image).ok()).toBe(true);
    await page.keyboard.press("Escape");
    await expect(viewer).toBeHidden();
    await expect(first).toBeFocused();

    await page.setViewportSize({ width: 375, height: 812 });
    expect(await top(1)).toBeGreaterThan(await top(0));
    await first.press("Enter");
    await page.getByRole("button", { name: "Previous painting" }).click();
    await expect(page.getByRole("dialog")).toHaveAccessibleName("Self-Portrait");
    await expect(page.getByRole("dialog")).toHaveAccessibleDescription(
      "12″ × 16″ Oil on Canvas 07/11/2023",
    );
    await page.getByRole("button", { name: "Next painting" }).click();
    await expect(page.getByRole("dialog")).toHaveAccessibleName("Princeton University Chapel");
    await viewer.getByRole("button", { name: "Close artwork" }).click();
    await expect(viewer).toBeHidden();
    await expect(page).toHaveURL(/\/art\/$/);
  });

  test("Other projects have their own gallery below the project links", async ({ page }) => {
    await page.goto("/projects/");
    const other = page.getByRole("region", { name: "Other projects" });
    const images = other.locator(".image-preview");
    await expect(images).toHaveCount(5);
    await images.first().click();
    const viewer = page.getByRole("dialog");
    await expect(viewer).toHaveAccessibleName("Robotic arm design");
    await expect(viewer).toHaveAccessibleDescription("Fusion 360");
    await page.getByRole("button", { name: "Previous image" }).click();
    await expect(viewer).toHaveAccessibleName("Basketball shooting form assistant");
    await page.keyboard.press("Escape");
    const hexapod = page.getByRole("link", { name: /Hexapod/ });
    await expect(hexapod.locator("img")).toHaveAttribute("src", /hexapod-v1\./);
    await hexapod.click();
    await expect(page).toHaveURL(/\/projects\/hexapod\/$/);
    await expect(page.locator(".project")).toContainText("self-directed summer project");
    await expect(page.locator(".project figure")).toHaveCount(6);
    await expect(page.locator(".project-cover figcaption")).toHaveText(
      "Hexapod v1 physical prototype",
    );
    await expect(page.locator(".project figcaption")).toContainText([
      "Hexapod v1 physical prototype",
      "Hexapod v2 CAD model",
      "Hexapod joint visualization in RViz",
      "Gazebo gait simulations",
    ]);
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
        "/coursework/",
        "/art/",
        "/blog/",
        "/blog/converting-waste-heat-to-usable-electricity/",
        "/projects/",
        "/projects/lightweight-wing/",
      ]),
    );
    const targets = new Set<string>();
    const anchors = new Set<string>();
    const icons = ["/favicon.ico", "/favicon.png", "/apple-touch-icon.png"];
    for (const path of routes) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      expect(await response!.text()).not.toMatch(/mailto:|[\w.+-]+@princeton\.edu/i);
      await expect(page.locator("main h1")).toBeVisible();
      const footer = page.locator("footer");
      await expect(footer.getByRole("link")).toHaveText(["LinkedIn"]);
      await expect(footer.getByRole("link")).toHaveAttribute(
        "href",
        "https://www.linkedin.com/in/minhthanhxnguyen",
      );
      await expect(footer.getByText("minhthanh [at] princeton [dot] edu")).toBeVisible();
      await expect(footer).toContainText(/© \d{4} Minh Thanh Nguyen/);
      await expect(page.locator('a[href*="github.com"]')).toHaveCount(0);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new URL(path, site).href,
      );
      await expect(page.locator("astro-island")).toHaveCount(0);
      const scripts = page.locator('script:not([type="application/ld+json"])');
      const isProject = /^\/projects\/[^/]+\/$/.test(path);
      const hasViewer = isProject || path === "/projects/" || path === "/art/";
      await expect(scripts).toHaveCount(hasViewer ? 1 : 0);
      if (hasViewer) {
        await expect(scripts).toHaveAttribute("type", "module");
        await expect(scripts).not.toHaveAttribute("src");
      }
      const data = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        icons: Array.from(
          document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]'),
          (link) => link.getAttribute("href"),
        ),
        ids: Array.from(document.querySelectorAll("[id]"), (n) => n.id),
        local: Array.from(document.links)
          .filter((a) => a.origin === location.origin)
          .map((a) => a.pathname + a.hash),
      }));
      expect(data.width, path).toBeLessThanOrEqual(360);
      expect(data.icons, path).toEqual(icons);
      if (path === "/") {
        const portrait = (await page.locator(".portrait").boundingBox())!;
        const bio = page.locator(".bio");
        await expect(bio).toHaveCSS("text-align", "left");
        const textLeft = (await bio.boundingBox())!.x;
        expect(textLeft).toBeGreaterThan(portrait.x + portrait.width);
        expect(textLeft).toBe((await page.locator(".identity").boundingBox())!.x);
        for (const src of icons) {
          await page.evaluate(async (src) => {
            const icon = new Image();
            icon.src = src;
            await icon.decode();
          }, src);
        }
      }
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
      if (isProject) {
        const previews = page.locator(".project .image-preview");
        const images = page.locator(".project img");
        await expect(previews).toHaveCount(await images.count());
        await expect(page.locator(".project figcaption")).toHaveCount(await images.count());
        await previews.first().click();
        const viewer = page.getByRole("dialog");
        await expect(viewer).toHaveAccessibleName(await page.locator("main h1").innerText());
        await expect(viewer).toHaveAccessibleDescription(
          await page.locator(".project-cover figcaption").innerText(),
        );
        const previous = page.getByRole("button", { name: "Previous image" });
        const next = page.getByRole("button", { name: "Next image" });
        if ((await images.count()) > 1) {
          await previous.click();
          await expect(viewer).toHaveAccessibleDescription(
            await page.locator(".project figcaption").last().innerText(),
          );
          await next.click();
          await expect(viewer.getByRole("img")).toHaveAccessibleName(
            (await images.first().getAttribute("alt"))!,
          );
        } else {
          await expect(previous.or(next)).toHaveCount(0);
        }
        await viewer.getByRole("button", { name: "Close image" }).click();
        await expect(viewer).toBeHidden();
      }
      if (path === "/art/") {
        const works = page.locator("figure");
        await expect(works).toHaveCount(19);
        await expect(works.first().getByRole("heading")).toHaveText("Princeton University Chapel");
        await expect(works.last()).toContainText("07/11/2023");
        await expect(page.locator("main")).not.toContainText("Eternal Faith");
      }
      if (path === "/coursework/") {
        for (const { id, title, abstract } of coursework) {
          const entry = page.locator(`section[aria-labelledby="${id}"]`);
          await expect(
            entry.getByRole("heading").getByRole("link", { name: title }),
          ).toHaveAttribute("href", `/coursework/${id}.pdf`);
          await expect(entry).toContainText(abstract);
        }
      }
      if (path === "/research/") {
        const thesis = page.locator('section[aria-labelledby="thermal-stabilization"] .prose p');
        await expect(thesis).toHaveCount(1);
        await expect(thesis).toContainText("attenuate local heat fluxes");
        await expect(thesis).toContainText("an array of liquid crystal pixels");
      }
      if (path === "/cv/") {
        const pdf = page.locator("main h1").getByRole("link", { name: "CV" });
        await expect(pdf).toHaveAttribute("href", "/cv/resume_minhthanhnguyen.pdf");
        await expect(pdf).toHaveAttribute("type", "application/pdf");
        await expect(page.getByText("Currently training", { exact: true })).toHaveCSS(
          "text-decoration-line",
          "underline",
        );
        const text = await page.locator("main").innerText();
        for (const section of Object.keys(cv.sections)) expect(text).toContain(section);
        for (const item of cv.sections.Experience) expect(text).toContain(item.company);
        for (const item of [...cv.sections.Research, ...cv.sections.Projects]) {
          expect(text).toContain(item.title);
          for (const highlight of item.highlights) expect(text).toContain(highlight);
        }
      }
      if (path === "/research/" || path === "/cv/") {
        for (const { id, title, advisors, pdf } of cv.sections.Research) {
          const heading = page.getByRole("heading", { name: title, exact: true });
          await expect(heading).toBeVisible();
          const link = heading.getByRole("link");
          if (id === "microchannels" && path === "/research/") {
            await expect(link).toHaveAttribute("href", "/research/graetz-microchannels.pdf");
            await expect(link).toHaveAttribute("type", "application/pdf");
          } else if (id === "crystal-nucleation" && path === "/research/") {
            await expect(link).toHaveAttribute(
              "href",
              "https://mediacentral.princeton.edu/media/OURSIP+Intern+-+Minh+Thanh+Nguyen/1_x5jvlsrr",
            );
            await expect(link).not.toHaveAttribute("type", "application/pdf");
          } else if (pdf) await expect(link).toHaveAttribute("href", pdf);
          else await expect(link).toHaveCount(0);
          if (path === "/research/") {
            await expect(heading).toHaveAttribute("id", id);
            await expect(page.locator(`section[aria-labelledby="${id}"]`)).toContainText(advisors);
          }
        }
      }
    }
    for (const link of anchors) {
      if (link.endsWith(".webp") || link.endsWith(".pdf")) {
        const file = await request.head(link);
        expect(file.status(), link).toBe(200);
        const type = link.endsWith(".pdf") ? "application/pdf" : "image/webp";
        expect(file.headers()["content-type"], link).toContain(type);
      } else {
        expect(targets.has(link) || routes.includes(link), link).toBeTruthy();
      }
    }
  });
});
