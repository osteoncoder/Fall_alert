import { test, expect } from "@playwright/test";

test("page loads without browser errors or broken navigation targets", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page).toHaveTitle(/FallAlert/);
  await expect(page.locator("h1")).toContainText("Your safety.");
  const missing = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .filter((link) => !document.querySelector(link.getAttribute("href")))
        .map((link) => link.hash),
    );
  expect(missing).toEqual([]);
  for (const id of [
    "features",
    "how-it-works",
    "app-preview",
    "safety",
    "get-started",
  ]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

for (const width of [320, 375, 390, 768, 1024, 1440]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const pageWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(pageWidth).toBeLessThanOrEqual(width);
  });
}

test("all four app tabs, keyboard controls, and in-phone navigation work", async ({
  page,
}) => {
  await page.goto("/#app-preview");
  for (const tab of ["home", "devices", "history", "settings"]) {
    await page.locator(`#tab-${tab}`).click();
    await expect(page.locator(`#tab-${tab}`)).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(page.locator(".preview-phone")).toHaveAttribute(
      "data-screen",
      tab,
    );
  }
  await page.locator("#tab-settings").focus();
  await page.keyboard.press("Home");
  await expect(page.locator("#tab-home")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("#tab-devices")).toBeFocused();
  await page.locator('.preview-phone [data-phone-tab="history"]').click();
  await expect(page.locator("#tab-history")).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("demo monitoring, severity filters, sensitivity, and pairing feedback work", async ({
  page,
}) => {
  await page.goto("/#app-preview");
  const monitoring = page.locator('.preview-phone [role="switch"]');
  await monitoring.click();
  await expect(monitoring).toHaveAttribute("aria-checked", "false");
  await expect(page.locator(".preview-phone .monitor-state")).toHaveText(
    "Paused",
  );
  await monitoring.click();
  await expect(page.locator(".preview-phone .monitor-state")).toHaveText(
    "Active",
  );
  await page.locator("#tab-history").click();
  await page.locator('.preview-phone [data-filter="Critical"]').click();
  await expect(page.locator(".preview-phone .app-alert:visible")).toHaveCount(
    1,
  );
  await page.locator('.preview-phone [data-filter="Medium"]').click();
  await expect(page.locator(".preview-phone .app-alert:visible")).toHaveCount(
    2,
  );
  await page.locator('.preview-phone [data-filter="All"]').click();
  await expect(page.locator(".preview-phone .app-alert:visible")).toHaveCount(
    3,
  );
  await page.locator("#tab-settings").click();
  await page.locator(".preview-phone .sensitivity-select").selectOption("High");
  await expect(page.locator(".toast")).toContainText(
    "Demo sensitivity set to high",
  );
  await page.locator("#tab-devices").click();
  await page.locator(".preview-phone .pair-device").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText(
    "no connection has been made",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});

test("download CTAs and footer links show honest placeholder information", async ({
  page,
}) => {
  await page.goto("/");
  for (const button of await page.locator("[data-get-app]").all()) {
    await button.click();
    await expect(page.getByRole("dialog")).toContainText(
      "no app store links available",
    );
    await page.locator(".dialog-close").click();
  }
  for (const type of ["contact", "privacy", "terms"]) {
    await page.locator(`[data-dialog="${type}"]`).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
  }
});

test("mobile navigation closes after navigation and becomes glass on scroll", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator(".menu-button");
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.locator('.nav-links a[href="#features"]').click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".nav-links")).not.toBeVisible();
  await expect(page.locator(".header")).toHaveClass(/scrolled/);
});
