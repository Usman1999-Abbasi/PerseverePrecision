import { expect, test } from "@playwright/test";

test("configured form validates, preserves details after delivery failure, and confirms only an acknowledged delivery", async ({
  page,
}) => {
  await page.goto("/contact?interest=cpms");
  await expect(page.getByLabel(/I.m interested in/)).toHaveValue("cpms");
  await page.getByRole("button", { name: "Send inquiry" }).click();
  await expect(page.getByLabel(/Name/)).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByLabel(/Work email/)).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(page.getByLabel(/Practice type/)).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(page.getByLabel(/Providers/)).toHaveAttribute(
    "aria-invalid",
    "true",
  );

  await page.getByLabel(/Name/).fill("Jordan Example");
  await page.getByLabel(/Work email/).fill("jordan@example.com");
  await page
    .getByLabel(/Company or practice/)
    .fill("Sample Outpatient Practice");
  await page.getByLabel(/Practice type/).selectOption("Primary care");
  await page.getByLabel(/Providers/).fill("8");
  await page
    .getByLabel(/What would you like to improve/)
    .fill("We would like to understand the referral-to-payment workflow.");

  let releaseResponse: (() => void) | undefined;
  const gate = new Promise<void>((resolve) => {
    releaseResponse = resolve;
  });
  await page.route("**/api/contact", async (route) => {
    await gate;
    await route.fulfill({
      status: 502,
      json: {
        error: "Delivery could not be confirmed. Your details are still here.",
      },
    });
  });
  await page.getByRole("button", { name: "Send inquiry" }).click();
  await expect(
    page.getByRole("button", { name: /Sending inquiry/ }),
  ).toBeDisabled();
  await expect(page.getByLabel(/Name/)).toBeDisabled();
  releaseResponse?.();
  await expect(
    page
      .getByRole("alert")
      .filter({ hasText: "Delivery could not be confirmed" }),
  ).toContainText("Delivery could not be confirmed");
  await expect(page.getByLabel(/Name/)).toHaveValue("Jordan Example");
  await expect(page.getByLabel(/Providers/)).toHaveValue("8");
  await expect(page.getByLabel(/What would you like to improve/)).toHaveValue(
    "We would like to understand the referral-to-payment workflow.",
  );
  await expect(
    page.getByText("Inquiry delivered", { exact: true }),
  ).toHaveCount(0);

  await page.unroute("**/api/contact");
  await page.route("**/api/contact", (route) =>
    route.fulfill({ status: 200, json: { success: true } }),
  );
  await page.getByRole("button", { name: "Send inquiry" }).click();
  await expect(
    page.getByText("Demo request received", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Your CPMS demo request is on its way to our team.",
    }),
  ).toBeVisible();
  await expect(page.getByRole("status")).toBeFocused();
});
