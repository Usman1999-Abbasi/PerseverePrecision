import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const routes = [
  "/",
  "/products/hrms",
  "/products/cpms",
  "/solutions/ai-agents",
  "/about",
  "/contact",
] as const;

async function expectNoOverflow(page: Page, soft = false) {
  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  const assert = soft ? expect.soft : expect;
  assert(
    widths.content,
    `${page.url()} at ${widths.viewport}px`,
  ).toBeLessThanOrEqual(widths.viewport + 1);
}

test("all six routes render, have unique metadata, and fit the viewport", async ({
  page,
}, testInfo) => {
  const titles = new Set<string>();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const title = await page.title();
    expect(title).toContain("Persevere Precision");
    expect(titles.has(title), `Duplicate title on ${route}`).toBe(false);
    titles.add(title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /\S.{40,}/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      route === "/"
        ? /^https:\/\/persevereprecision\.com\/?$/
        : `https://persevereprecision.com${route}`,
    );
    await expectNoOverflow(page);
  }

  for (const width of testInfo.project.name === "mobile"
    ? [320, 768]
    : [1920]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      await page.goto(route);
      await expectNoOverflow(page, true);
    }
  }

  expect(errors).toEqual([]);
});

test("HRMS destination and CPMS availability remain accurate", async ({
  page,
}) => {
  await page.goto("/products/hrms");
  const destination = page.getByRole("link", { name: /^Explore Persevere HCM/ });
  await expect(destination.first()).toHaveAttribute(
    "href",
    "https://perseverehcm.com/",
  );
  await page.goto("/products/cpms");
  await expect(
    page.getByText(/Private preview|In development/, { exact: false }).first(),
  ).toBeVisible();
  await expect(
    page
      .getByRole("link", { name: "Request a CPMS demo", exact: true })
      .first(),
  ).toHaveAttribute("href", /\/contact\?/);
});

test("desktop product navigation works with the keyboard and restores focus", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop",
    "Desktop dropdown navigation.",
  );
  await page.goto("/");
  const products = page.getByRole("button", { name: "Products", exact: true });
  await products.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menu")).toBeVisible();
  await expect(
    page.getByRole("menuitem", { name: /Persevere HCM/ }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(products).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("menuitem", { name: /Persevere HCM/ }),
  ).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: /CPMS/ })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/products\/cpms$/);
});

test("mobile navigation opens by keyboard, traps focus, closes with Escape, and follows product links", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile dialog navigation.");
  await page.goto("/");
  const openMenu = page.getByRole("button", { name: "Open menu", exact: true });
  await openMenu.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("button", { name: "Close menu" }),
  ).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "Book a demo" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(openMenu).toBeFocused();
  await openMenu.click();
  await dialog.getByRole("link", { name: "CPMS", exact: true }).click();
  await expect(page).toHaveURL(/\/products\/cpms$/);
  await expect(dialog).toHaveCount(0);
  await expectNoOverflow(page);
});

test("sample product preview supports keyboard tabs, tour controls, and the complete CPMS flow", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/");
  const cpms = page.getByRole("tab", { name: "CPMS", exact: true });
  await cpms.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(
    page.getByRole("tab", { name: "Persevere HCM", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(
    page.getByRole("tab", { name: "AI Automation", exact: true }),
  ).toBeFocused();
  await cpms.click();
  const panel = page.getByRole("tabpanel");
  await expect(
    panel.getByText("Interactive preview  sample data", { exact: true }),
  ).toBeVisible();
  await panel.getByRole("button", { name: "Play tour", exact: true }).click();
  await expect(panel.getByRole("button", { name: "Pause tour" })).toBeVisible();
  await page.clock.fastForward(2000);
  await expect(
    panel.getByRole("button", { name: "Complete intake", exact: true }),
  ).toBeVisible();
  await panel.getByRole("button", { name: "Pause tour" }).click();
  await page.clock.fastForward(4000);
  await expect(
    panel.getByRole("button", { name: "Complete intake", exact: true }),
  ).toBeVisible();
  await panel.getByRole("button", { name: "Replay tour" }).click();
  await expect(
    panel.getByRole("button", { name: "Select referral", exact: true }),
  ).toBeVisible();
  await panel
    .getByRole("button", { name: "Reset preview", exact: true })
    .click();

  for (const action of [
    "Select referral",
    "Complete intake",
    "Schedule visit",
  ]) {
    await panel.getByRole("button", { name: action, exact: true }).click();
  }
  await expect(
    panel.getByRole("heading", { name: "Appointment preview complete" }),
  ).toBeVisible();
  await expect(
    panel.getByText(
      "This demonstration does not create real records or appointments.",
      { exact: true },
    ),
  ).toBeVisible();
  await panel
    .getByRole("button", { name: "Reset preview", exact: true })
    .first()
    .click();
  await expect(
    panel.getByRole("button", { name: "Select referral", exact: true }),
  ).toBeVisible();
});

test("before and after comparison remains operable without dragging", async ({
  page,
}) => {
  await page.goto("/");
  const controls = page.getByRole("group", { name: "Workflow comparison" });
  const before = controls.getByRole("button", { name: "Before: fragmented" });
  const after = controls.getByRole("button", { name: "After: connected" });
  await before.focus();
  await page.keyboard.press("Enter");
  await expect(before).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("heading", { name: "Every handoff starts another search." }),
  ).toBeVisible();
  await after.click();
  await expect(after).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("heading", { name: "The context travels with the work." }),
  ).toBeVisible();
});

test("CPMS module details open by keyboard and planned work remains separate", async ({
  page,
}) => {
  await page.goto("/products/cpms");
  const documentation = page.locator("details").filter({
    has: page.locator("summary", { hasText: "Clinical documentation" }),
  });
  await documentation.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(documentation).toHaveAttribute("open", "");
  await expect(
    documentation.getByText(
      "AI-assisted SOAP drafts from typed session details",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(page.getByText("Planned", { exact: true })).toBeVisible();
  await expect(page.getByText("Voice-to-note", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Built with HIPAA safeguards in mind." }),
  ).toBeVisible();
});

test("reduced motion keeps the headline and interactive content available without automatic visual movement", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Precision software. For the work that matters.",
  );
  await expect(
    page.getByRole("button", { name: "Pause rotating phrase" }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Play tour", exact: true }).click();
  await expect(page.locator(".scripted-cursor")).toHaveCount(0);
  await page.getByRole("button", { name: "Pause tour" }).click();
  const movingAnimations = await page.evaluate(
    () =>
      document.getAnimations().filter((animation) => {
        const timing = animation.effect?.getComputedTiming();
        return (
          animation.playState === "running" &&
          timing &&
          (timing.iterations === Infinity || Number(timing.duration) > 50)
        );
      }).length,
  );
  expect(movingAnimations).toBe(0);
  await expect(
    page.getByRole("button", { name: "Select referral", exact: true }),
  ).toBeVisible();
});

test("indexing endpoints expose the canonical site routes", async ({
  request,
}, testInfo) => {
  test.skip(
    testInfo.project.name === "mobile",
    "Viewport-independent HTTP check.",
  );
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  for (const route of routes) {
    expect(xml).toContain(
      `https://persevereprecision.com${route === "/" ? "" : route}`,
    );
  }
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain(
    "https://persevereprecision.com/sitemap.xml",
  );
});

test("contact adapts to product interest and the form always looks and stays operable", async ({
  page,
}) => {
  await page.goto("/contact?interest=cpms");
  await expect(page.getByLabel(/I.m interested in/)).toHaveValue("cpms");
  await expect(page.getByLabel(/Practice type/)).toBeVisible();
  await expect(page.getByLabel(/Providers/)).toBeVisible();
  await page.getByLabel(/I.m interested in/).selectOption("hrms");
  await expect(page.getByLabel(/Practice type/)).toHaveCount(0);
  await expect(page.getByLabel(/Providers/)).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Send inquiry", exact: true }),
  ).toBeEnabled();
  await expect(
    page.getByText("Inquiry delivered", { exact: true }),
  ).toHaveCount(0);
});

test("contact form shows the success screen on submit while delivery isn't wired to a real destination yet", async ({
  page,
}) => {
  await page.goto("/contact?interest=hrms");
  await page.getByLabel(/Name/).fill("Jordan Example");
  await page.getByLabel(/Work email/).fill("jordan@example.com");
  await page.getByLabel(/Company or practice/).fill("Sample Company");
  await page
    .getByLabel(/What would you like to improve/)
    .fill("Please show us the workforce management platform.");
  await page.getByRole("button", { name: "Send inquiry", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Thank you for the context." }),
  ).toBeVisible();
  await expect(page.getByRole("status")).toBeFocused();
});

test("contact API rejects invalid data and cannot claim delivery without configuration", async ({
  request,
}, testInfo) => {
  test.skip(
    testInfo.project.name === "mobile",
    "Viewport-independent server validation check.",
  );
  const invalid = await request.post("/api/contact", {
    data: { name: "J", email: "invalid", interest: "cpms" },
  });
  expect(invalid.status()).toBe(422);
  expect(await invalid.json()).toMatchObject({
    fields: { email: expect.any(Array), name: expect.any(Array) },
  });

  const missingPractice = await request.post("/api/contact", {
    data: {
      name: "Jordan Example",
      email: "jordan@example.com",
      company: "Sample Practice",
      interest: "cpms",
      message: "Please show us the intake workflow.",
    },
  });
  expect(missingPractice.status()).toBe(422);
  expect(await missingPractice.json()).toMatchObject({
    fields: {
      practiceType: expect.any(Array),
      providerCount: expect.any(Array),
    },
  });

  const unavailable = await request.post("/api/contact", {
    data: {
      name: "Jordan Example",
      email: "jordan@example.com",
      company: "Sample Company",
      interest: "hrms",
      message: "Please show us the workforce management platform.",
    },
  });
  expect(unavailable.status()).toBe(503);
  const body = await unavailable.json();
  expect(body.success).not.toBe(true);
  expect(body.error).toContain("info@persevereprecision.com");
});

for (const route of routes) {
  test(`no detectable WCAG accessibility violations on ${route}`, async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name === "mobile",
      "Axe coverage runs once per page; mobile interaction is tested separately.",
    );
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    await testInfo.attach("axe-report", {
      body: JSON.stringify(result.violations, null, 2),
      contentType: "application/json",
    });
    expect(
      result.violations.map(({ id, nodes }) => ({
        id,
        affectedNodes: nodes.length,
        examples: nodes.slice(0, 5).map((node) => ({
          target: node.target,
          summary: node.failureSummary,
        })),
      })),
    ).toEqual([]);
  });
}
