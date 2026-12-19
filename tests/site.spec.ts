import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const details = ["milestone-birthdays", "gatherings-with-personality", "little-moments-big-memories"];
const pages = ["/", "/events", "/services", "/about", "/inquire", "/privacy", ...details.map((slug) => "/events/" + slug)];

for (const width of [320, 375, 390, 430, 768, 1024, 1440]) {
  test("layouts fit at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });
    for (const path of pages) {
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }

    await page.goto("/");
    const sticky = page.locator(".mobile-inquiry");
    if (width < 768) {
      await page.setViewportSize({ width, height: 650 });
      await expect(sticky).toBeHidden();
      const mainButton = page.locator(".hero-actions .button");
      await expect(mainButton).toBeInViewport();
      await expect(page.locator(".hero-image")).toBeInViewport({ ratio: 0.65 });
      await page.evaluate(() => window.scrollTo(0, document.querySelector(".home-hero")!.getBoundingClientRect().height));
      await expect(sticky).toBeVisible();
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect(sticky).toBeHidden();
      await page.evaluate(() => window.scrollTo(0, document.querySelector(".home-hero")!.getBoundingClientRect().height));
      await expect(sticky).toBeVisible();
      const privacy = page.getByRole("link", { name: "Privacy Policy", exact: true });
      await privacy.focus();
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const link = await privacy.boundingBox();
      const dock = await sticky.boundingBox();
      expect(link!.y + link!.height).toBeLessThanOrEqual(dock!.y);
      await sticky.getByRole("link").click();
      await expect(page).toHaveURL(/\/inquire$/);
      await expect(sticky).toHaveCount(0);
    } else {
      await expect(sticky).toBeHidden();
    }
  });
}

test("mobile booking dock appears after scrolling past the hero on a short screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 250 });
  await page.goto("/");
  const dock = page.locator(".mobile-inquiry");
  await expect(page.locator(".hero-actions .button")).not.toBeInViewport();
  await expect(dock).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(dock).toBeVisible();
});

test("pages, images, metadata, and internal links resolve", async ({ page, request }) => {
  const errors: string[] = [];
  const titles = new Set<string>();
  const internalLinks = new Set<string>();
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });

  for (const path of pages) {
    const response = await page.goto(path);
    expect(response?.ok()).toBeTruthy();
    expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    titles.add(await page.title());
    const canonical = await page.locator("link[rel='canonical']").getAttribute("href");
    expect(new URL(canonical!).pathname).toBe(path);
    await expect(page.locator("meta[property='og:image']")).toHaveCount(1);
    const links = await page.locator("a[href^='/']").evaluateAll((elements) => elements.map((element) => element.getAttribute("href")!));
    for (const href of links) internalLinks.add(href);
    for (const image of await page.locator("main img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await expect(image).toHaveAttribute("alt", /.+/);
    }
    const instagram = page.locator("footer").getByRole("link", { name: /on Instagram/ });
    await expect(instagram).toHaveAttribute("href", "https://www.instagram.com/stylewithgraceevents/");
    await expect(instagram).toHaveAttribute("target", "_blank");
    await expect(instagram.locator("svg")).toHaveAttribute("width", "20");
    await expect(page.locator("footer").getByRole("link", { name: "Bookings@stylewithgraceevents.com" }))
      .toHaveAttribute("href", "mailto:Bookings@stylewithgraceevents.com");
  }

  expect(titles.size).toBe(pages.length);
  for (const href of internalLinks) {
    const [path, fragment] = href.split("#");
    expect((await request.get(path)).ok(), path).toBeTruthy();
    if (fragment) {
      await page.goto(href);
      await expect(page.locator("[id='" + fragment + "']")).toBeVisible();
    }
  }
  for (const path of ["/sitemap.xml", "/images/brand/social.jpg", "/robots.txt"]) {
    expect((await request.get(path)).ok(), path).toBeTruthy();
  }
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  expect(errors).toEqual([]);
});

test("desktop navigation, service links, FAQ, and CTA routes", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await nav.getByRole("link", { name: "Our Events" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Celebrations with personality.");
  await nav.getByRole("link", { name: "Meet Kouri" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Meet Kouri");
  await page.locator("header").getByRole("link", { name: /Style With Grace Events home/ }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.getByRole("link", { name: "Event Design", exact: true }).click();
  await expect(page).toHaveURL(/\/services#event-design$/);
  await page.getByText("Does sending an inquiry reserve my date?").click();
  await expect(page.getByText("Sending an inquiry starts the conversation.")).toBeVisible();
  await page.getByRole("link", { name: "Let’s Design Your Event" }).click();
  await expect(page.getByLabel("Services of interest")).toHaveValue("Event Design");
  await nav.getByRole("link", { name: "Inquire" }).click();
  await expect(page).toHaveURL(/\/inquire$/);
});

test("mobile menu supports keyboard, Escape, focus return, and navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("button", { name: "Close menu" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link", { name: "Our Events" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "Services", exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(menu).toBeHidden();
});

test("lightbox supports buttons, arrow keys, swipe, and focus return", async ({ page }) => {
  await page.goto("/events/milestone-birthdays");
  const opener = page.getByRole("button", { name: "Enlarge full setting" });
  await opener.click();
  const lightbox = page.getByRole("dialog", { name: "Celebration photographs" });
  await expect(lightbox).toBeVisible();
  await expect(lightbox.getByRole("button", { name: "Close gallery" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(lightbox.getByText("Photograph 2 of 2")).toBeVisible();
  await lightbox.getByRole("button", { name: "Previous photograph" }).click();
  await expect(lightbox.getByText("Photograph 1 of 2")).toBeVisible();

  const stage = lightbox.locator(".lightbox-stage");
  await stage.evaluate((element) => {
    const start = new Touch({ identifier: 1, target: element, clientX: 230, clientY: 100 });
    const end = new Touch({ identifier: 1, target: element, clientX: 115, clientY: 101 });
    element.dispatchEvent(new TouchEvent("touchstart", { touches: [start], bubbles: true }));
    element.dispatchEvent(new TouchEvent("touchend", { changedTouches: [end], bubbles: true }));
  });
  await expect(lightbox.getByText("Photograph 2 of 2")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(lightbox).toBeHidden();
  await expect(opener).toBeFocused();
});

test("representative desktop and mobile pages pass automated WCAG AA checks", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/events", "/events/milestone-birthdays", "/services", "/about", "/inquire", "/privacy"]) {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target }) => target) })), path + " at " + width).toEqual([]);
    }
  }
});
