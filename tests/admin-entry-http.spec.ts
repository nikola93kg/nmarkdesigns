import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("admin entry preserves the public origin, serves the public portal, and protects private routes", async ({ request }) => {
  for (const path of ["/admin", "/admin/"]) {
    const response = await request.get(path, {
      maxRedirects: 0,
      headers: { host: "nmarkdesigns.com", "x-forwarded-host": "0.0.0.0:3000", "x-forwarded-proto": "https" },
    });
    expect(response.status()).toBe(307);
    expect(response.headers().location).toBe("/admin/sr/");
    expect(new URL(response.headers().location, "https://nmarkdesigns.com").origin).toBe("https://nmarkdesigns.com");
    expect(response.headers()["cache-control"]).toContain("no-store");
    expect(response.headers()["x-robots-tag"]).toContain("noindex");
  }

  for (const path of ["/admin/sr", "/admin/sr/", "/admin/en", "/admin/en/"]) {
    const portal = await request.get(path, { maxRedirects: 0 });
    expect(portal.status()).toBe(200);
    expect(portal.headers()["cache-control"]).toContain("no-store");
    expect(portal.headers()["x-robots-tag"]).toContain("noindex");
    const html = await portal.text();
    expect(html).toContain("NMark Admin Portal");
    expect(html).toContain("https://clients.nmarkdesigns.com");
    expect(html).toContain("https://vault.nmarkdesigns.com");
    expect(html).toContain("AI Assistant Admin");
  }

  const fakeId = "00000000-0000-4000-8000-000000000000";
  for (const [locale, path] of [
    ["sr", "/admin/sr/ai-assistant/"],
    ["en", "/admin/en/ai-assistant/"],
    ["sr", "/admin/sr/ai-assistant/conversations/"],
    ["sr", "/admin/sr/ai-assistant/leads/"],
    ["sr", `/admin/sr/ai-assistant/conversations/${fakeId}/`],
    ["sr", `/admin/sr/ai-assistant/leads/${fakeId}/`],
  ] as const) {
    const protectedResponse = await request.get(path, { maxRedirects: 0 });
    expect(protectedResponse.status()).toBe(307);
    expect(protectedResponse.headers().location).toContain(`/admin/${locale}/login/`);
  }

  for (const icon of [
    "/admin-portal/client-hub.webp",
    "/admin-portal/pass-vault.webp",
    "/admin-portal/ai-assistant-admin.webp",
  ]) {
    const asset = await request.get(icon, { maxRedirects: 0 });
    expect(asset.status()).toBe(200);
  }

  const login = await request.get("/admin/sr/login/");
  expect(login.status()).toBe(200);
  expect(await login.text()).toContain("Admin prijava");
});

test("admin portal passes accessibility, link, and responsive checks on mobile and desktop", async ({ page }) => {
  for (const locale of ["sr", "en"] as const) {
    for (const width of [375, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/admin/${locale}/`);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { name: "NMark Admin Portal", exact: true })).toBeVisible();
      await expect(page.getByRole("link", { name: /Client Hub/i })).toHaveAttribute("href", "https://clients.nmarkdesigns.com");
      await expect(page.getByRole("link", { name: /Pass Vault/i })).toHaveAttribute("href", "https://vault.nmarkdesigns.com");
      await expect(page.getByRole("link", { name: /AI Assistant Admin/i })).toHaveAttribute("href", `/admin/${locale}/login/`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()).violations).toEqual([]);
    }
  }

  await page.goto("/admin/sr/");
  await page.getByRole("link", { name: /AI Assistant Admin/i }).click();
  await expect(page).toHaveURL("/admin/sr/login/");
  await expect(page.getByRole("heading", { name: "Admin prijava", exact: true })).toBeVisible();
});
