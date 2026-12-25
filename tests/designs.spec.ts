import { expect, test } from "@playwright/test";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const local = (path: string) => pathToFileURL(resolve("dist", path)).href;
test.beforeEach(async ({ page }) => {
  await page.route(/^https?:/, (route) => route.abort());
});

test("installation adjustments apply only with installation and appear in the request", async ({
  page,
}) => {
  await page.goto(local("planner/index.html"));
  await page.locator("#sample").click();
  for (let i = 0; i < 3; i++) await page.locator("#next").click();
  await page.locator('[name="access"]').selectOption("Water only");
  await page.locator('[name="month"]').selectOption("July");
  await page.locator("#next").click();
  await expect(page.locator("#planTotal")).toHaveText("$9,400");
  await page.getByRole("checkbox", { name: /Delivery/ }).check();
  await expect(page.locator("#planTotal")).toHaveText("$11,500");
  await expect(page.locator("#subtotal")).toContainText("$11,500");
  await page.locator("#next").click();
  await page.locator("#sales").click();
  await expect(page.locator("#summary")).toContainText(
    "Water-only access · +$650",
  );
  await expect(page.locator("#summary")).toContainText(
    "July installation · +$250",
  );
  await page.locator("#back").click();
  await page.locator("#back").click();
  await page.locator('[name="access"]').selectOption("Road");
  for (const [month, expected] of [
    ["April", "$10,400"],
    ["May", "$10,600"],
    ["June", "$10,600"],
    ["August", "$10,850"],
    ["September", "$10,400"],
  ]) {
    await page.locator('[name="month"]').selectOption(month);
    await expect(page.locator("#planTotal")).toHaveText(expected);
  }
  await page.locator("#next").click();
  await page.locator("#next").click();
  await expect(page.locator("#result strong")).toHaveText("$10,400");
  await expect(page.locator("#items")).toContainText("−$200");
  await page.locator("#back").click();
  await page.getByRole("checkbox", { name: /Delivery/ }).uncheck();
  await expect(page.locator("#planTotal")).toHaveText("$9,400");
});

for (const design of ["original", "lakeside", "planner"]) {
  test(
    design + " completes a fictional estimate with all extras",
    async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(local(design + "/index.html"));
      await expect(page.locator(".wordmark")).toBeVisible();
      if (design === "lakeside") {
        await expect(page.locator(".lake-photo")).toHaveJSProperty(
          "naturalWidth",
          1024,
        );
      }
      await page.locator("#sample").click();
      for (let step = 0; step < 6; step++) {
        await expect(page.locator("fieldset:visible")).toHaveCount(1);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        if (step === 4) {
          for (const box of await page.getByRole("checkbox").all())
            await box.check();
          if (design === "planner") {
            await expect(page.locator("#planTotal")).toHaveText("$14,200");
            await page
              .getByRole("button", { name: "Watercraft", exact: true })
              .click();
            await expect(page.locator('[name="year"]')).toHaveValue("2024");
            for (let i = 0; i < 3; i++) await page.locator("#next").click();
          }
        }
        if (step < 5) await page.locator("#next").click();
      }
      await expect(page.locator("#result strong")).toHaveText("$14,200");
      await page.locator("#sales").click();
      await expect(page.locator("#summary")).toContainText("Lake Muskoka");
      await expect(page.locator("#summary")).toContainText(
        "Delivery and installation · $1,200",
      );
      await expect(page.locator("#saveState")).toContainText("No request sent");
      await page.locator("#next").click();
      if (design === "planner") {
        await expect(page.locator("#planTotal")).toHaveText("$9,400");
        await expect(page.locator("#planDetails")).toBeEmpty();
      }
      expect(errors).toEqual([]);
    },
  );
}
test("comparison opens all three interactive designs and switches preview size", async ({
  page,
}) => {
  await page.goto(local("index.html"));
  await expect(page.locator("iframe")).toHaveCount(3);
  for (const frame of page.frames().slice(1)) {
    await expect(frame.locator("#sample")).toBeVisible();
  }
  await page.getByRole("button", { name: "Phone" }).click();
  await expect(page.locator("iframe").first()).toHaveAttribute("width", "390");
  await page.getByRole("button", { name: "Desktop" }).click();
  await expect(page.locator("iframe").first()).toHaveAttribute("width", "1160");
});
