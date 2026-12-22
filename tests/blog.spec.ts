import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { getBlogPosts, maintenanceGuideSlug } from "@/content/blog";
import { blogLabels } from "@/content/blog-editorial";
import { formatMoney, getCarePlanMarketPrice } from "@/content/pricing";
import { serviceDefinitions } from "@/content/services";
import { localizedBlogPostPath, localizedPath, localizedServicePath } from "@/lib/routes";

for (const locale of ["sr", "en"] as const) {
  const guide = localizedBlogPostPath(maintenanceGuideSlug, locale);
  const basic = getCarePlanMarketPrice("basic-care", locale);
  const hosting = getCarePlanMarketPrice("hosting", locale);
  const annual = formatMoney(basic * 12 + hosting, locale);

  test(`${locale} maintenance costs are discoverable without JavaScript`, async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false });
    try {
      const service = localizedServicePath(serviceDefinitions.maintenance.slugs[locale], locale);
      const pricing = localizedPath("pricing", locale);
      for (const path of [pricing, service]) {
        await page.goto(path);
        await expect(page.locator(`main a[href="${guide}"]`)).toBeVisible();
      }
      await page.locator(`main a[href="${guide}"]`).click();
      await expect(page.locator("main table")).toContainText(annual);
      await expect(page.locator(`main article a[href="${service}"]`)).toBeVisible();
      await expect(page.locator(`main article a[href="${pricing}#maintenance"]`).first()).toBeVisible();
      await expect(page.locator(`main article a[href="${localizedPath("contact", locale)}"]`)).toBeVisible();
    } finally {
      await page.close();
    }
  });

  test(`${locale} calculator counts monthly fees twelve times and renewals once`, async ({ page }) => {
    await page.goto(guide);
    const calculator = page.locator("main fieldset");
    const amounts = calculator.getByRole("textbox");
    const total = calculator.locator("output");
    await expect(total).toContainText(annual);
    await expect(amounts.nth(0)).toHaveValue(String(basic));
    await expect(amounts.nth(1)).toHaveValue(String(hosting));
    await amounts.nth(0).fill("12,50");
    await amounts.nth(1).clear();
    await amounts.nth(2).fill("9.99");
    await amounts.nth(3).fill("0,50");
    await expect(total).toContainText(locale === "sr" ? "160,49 €" : "$160.49");
    for (const invalid of ["-3", "10.345", "oops"]) {
      await amounts.nth(1).fill(invalid);
      await expect(amounts.nth(1)).toHaveAttribute("aria-invalid", "true");
      await expect(total).not.toContainText(/\d+[.,]\d+/);
    }
    await calculator.getByRole("button").press("Enter");
    await expect(total).toContainText(annual);
    await expect(amounts.nth(2)).toHaveValue("");
  });

  test(`${locale} blog guides, images, navigation and schema`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.goto(`/${locale}/blog/`);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main article")).toHaveCount(getBlogPosts(locale).length);
    for (const post of getBlogPosts(locale)) {
      await page.goto(`/${locale}/blog/${post.slug}/`);
      await expect(page.locator("h1")).toHaveText(post.title);
      expect(post.sections.length).toBeGreaterThanOrEqual(5);
      await expect(page.getByRole("navigation", { name: blogLabels[locale].contents }).locator("a")).toHaveCount(post.sections.length);
      const expectedImageCount = 1 + post.sections.reduce((count, section) => count + (section.media?.length ?? 0), 0);
      const images = page.locator("figure img");
      await expect(images).toHaveCount(expectedImageCount);
      for (let index = 0; index < expectedImageCount; index++) {
        const image = images.nth(index);
        await image.scrollIntoViewIfNeeded();
        await expect(image).toBeVisible();
        await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
      }
      await page.getByRole("navigation", { name: blogLabels[locale].contents }).locator("a").last().click();
      await expect(page).toHaveURL(new RegExp(`#section-${post.sections.length}$`));
      const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
      const article = schemas.flatMap((text) => JSON.parse(text)["@graph"] ?? []).find((entry) => entry["@type"] === "BlogPosting");
      expect(article.headline).toBe(post.title);
      expect(article.inLanguage).toBe(locale);
      expect(article.abstract).toBe(post.answer);
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", `https://nmarkdesigns.com${post.socialImage}`);
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", `https://nmarkdesigns.com${post.socialImage}`);
      const accessibility = await new AxeBuilder({ page }).include("main").analyze();
      expect(accessibility.violations).toEqual([]);
    }
  });

  test(`${locale} responsive blog layouts`, async ({ page }) => {
    for (const width of [375, 430, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of [`/${locale}/blog/`, `/${locale}/blog/${getBlogPosts(locale)[0].slug}/`]) {
        await page.goto(path);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        await expect(page.locator("h1")).toBeVisible();
        await page.screenshot({ path: `test-results/blog-${locale}-${width}-${path.split("/").length}.png`, fullPage: true });
      }
    }
  });
}
