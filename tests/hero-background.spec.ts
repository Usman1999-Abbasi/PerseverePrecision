import { expect, test, type Locator } from "@playwright/test";

async function backgroundPosition(gradient: Locator) {
  return gradient.evaluate((element) => getComputedStyle(element).backgroundPosition);
}

test("the hero background moves automatically through its 12-second gradient loop", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const gradient = page.locator(".hero-gradient");
  await expect(gradient).toHaveAttribute("aria-hidden", "true");
  await expect(gradient).toHaveCSS("animation-duration", "12s");
  await expect(gradient).toHaveCSS("animation-play-state", "running");
  const initial = await backgroundPosition(gradient);
  await expect.poll(() => backgroundPosition(gradient)).not.toBe(initial);
});

test("reduced motion keeps content visible and responds to live preference changes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const gradient = page.locator(".hero-gradient");
  const headline = page.getByRole("heading", { level: 1 });
  await expect(headline).toBeVisible();
  await expect(headline).toHaveAccessibleName(
    "Precision software. For the work that matters.",
  );
  await expect(gradient).toHaveCSS("animation-name", "none");

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(gradient).toHaveCSS("animation-play-state", "running");
  await expect(gradient).toHaveCSS("animation-duration", "12s");
  const initial = await backgroundPosition(gradient);
  await expect.poll(() => backgroundPosition(gradient)).not.toBe(initial);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(gradient).toHaveCSS("animation-name", "none");
  const held = await backgroundPosition(gradient);
  await page.waitForTimeout(250);
  expect(await backgroundPosition(gradient)).toBe(held);
});
