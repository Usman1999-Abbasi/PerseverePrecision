import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const base = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";
const out = process.env.PREVIEW_OUTPUT_DIR ?? "/tmp/persevere-previews";
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_BROWSER_CHANNEL ?? "chrome",
  headless: true,
});
for (const [name, width, height] of [
  ["desktop", 1440, 1000],
  ["mobile", 390, 844],
]) {
  const context = await browser.newContext({
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  for (const [slug, path] of [
    ["home", "/"],
    ["cpms", "/products/cpms"],
    ["contact", "/contact?interest=cpms"],
    ["about", "/about"],
  ]) {
    await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
    await page.screenshot({
      path: `${out}/${slug}-${name}.png`,
      fullPage: false,
    });
    if (slug === "home") {
      await page.locator("#products").scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${out}/portfolio-${name}.png` });
      await page.locator("#interactive-preview").scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${out}/demo-${name}.png` });
    }
  }
  await context.close();
}
await browser.close();
console.log(`Saved desktop and mobile previews to ${out}`);
