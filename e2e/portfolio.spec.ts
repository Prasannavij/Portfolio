import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const pages = ["/", "/projects/nexadev", "/projects/ragforge", "/projects/idocx", "/projects/zlendorealty", "/projects/fitvision", "/projects/language-projects", "/projects/browser-agent"];

/** Stands in for the files on GitHub, so the tests don't depend on what is there. */
const fakeGitHub = (page: Page, state: string) =>
  page.route("https://raw.githubusercontent.com/**", (route) => {
    const file = new URL(route.request().url()).pathname.split("/main/")[1];
    return state === "blocked"
      ? route.abort()
      : route.fulfill({ path: file, headers: { "access-control-allow-origin": "*" } });
  });

for (const width of [320, 390, 768, 1024, 1366, 1920]) {
  test(`fits a ${width}px screen without sideways scrolling`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of pages) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}

test("slides the introduction into place, fully visible on a short laptop screen", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 650 });
  await page.goto("/");
  const section = page.locator("main section").first();
  for (const item of [section.getByRole("link", { name: "View projects" }), section.getByText("Certifications"), section.getByRole("img", { name: "Prasanna Vijayakumar", exact: true })]) {
    await expect(item).toBeInViewport({ ratio: 0.95 });
  }
});

test("loads the custom fonts", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, "")),
  );
  expect(loaded).toEqual(expect.arrayContaining(["Anton", "Allison", "Inter", "JetBrains Mono"]));
});

test("goes from a project page back to a home section, and highlights it", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/projects/nexadev");
  await page.getByRole("navigation").getByRole("link", { name: "Skills" }).click();
  await expect(page.getByRole("heading", { name: "Skills", exact: true })).toBeInViewport();
  await expect(page.getByRole("navigation").getByRole("link", { name: "Skills" })).toHaveAttribute("aria-current", "true");
});

test("starts at the top when opened or refreshed, even after visiting a section", async ({ page }) => {
  const settledAtTop = async () => {
    await expect(page.getByRole("link", { name: "View projects" })).toBeInViewport();
    await page.waitForTimeout(1500);
    expect(await page.evaluate(() => scrollY)).toBe(0);
  };
  await page.goto("/#projects");
  await settledAtTop();

  await page.getByRole("link", { name: "View projects" }).click();
  await expect(page.getByRole("heading", { name: "Selected projects" })).toBeInViewport();
  await page.waitForTimeout(1000);
  await page.reload();
  await settledAtTop();

  await page.mouse.wheel(0, 2500);
  await page.waitForTimeout(800);
  await page.reload();
  await settledAtTop();
});

test("opens and closes the phone menu", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Let's work together" })).toBeInViewport();
});

test("search ranks the matching project first and opens it in a new tab", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("invoice data from a PDF");
  const first = page.locator("#search ol li").first();
  await expect(first).toContainText("iDocX");
  const [tab] = await Promise.all([page.waitForEvent("popup"), first.getByRole("link").click()]);
  await expect(tab).toHaveURL(/\/projects\/idocx$/);
  await expect(tab.getByRole("heading", { level: 1 })).toHaveText("iDocX");
  await expect(page).toHaveURL(/\/$/);
});

for (const github of ["reachable", "blocked"]) {
  test(`shows the profile photo when GitHub is ${github}`, async ({ page }) => {
    await fakeGitHub(page, github);
    await page.goto("/");
    const photo = page.getByRole("img", { name: "Prasanna Vijayakumar, portrait" });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
    await expect(photo).toHaveAttribute("src", github === "blocked" ? "/Photo/my_pic.png" : /^https:\/\/raw\.githubusercontent\.com\//);
  });
}

for (const github of ["reachable", "blocked"]) {
  test(`opens and downloads the resume when GitHub is ${github}`, async ({ page }) => {
    await fakeGitHub(page, github);
    await page.goto("/resume");
    await expect(page.locator("iframe")).toHaveAttribute("src", github === "blocked" ? "/Resume/Prasanna_vijayakumar.pdf" : /^blob:/);
    const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Download" }).click()]);
    expect(download.suggestedFilename()).toBe("Prasanna_Vijayakumar_Resume.pdf");
    expect(readFileSync(await download.path()).subarray(0, 5).toString()).toBe("%PDF-");
  });
}
