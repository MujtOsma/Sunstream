import { expect, test, type Page } from "@playwright/test";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

test.beforeEach(async ({ page }) => {
  await page.route(/^https?:/, (route) => route.abort());
  await page.goto(pathToFileURL(resolve("index.html")).href);
});

async function advance(page: Page, count: number) {
  for (let i = 0; i < count; i++) {
    await page.getByRole("button", { name: /Continue/ }).click();
  }
}

test("sample shows the base price and keeps the reference when revisited", async ({
  page,
}) => {
  await page.getByRole("button", { name: /Sea-Doo Spark example/ }).click();
  await advance(page, 4);
  await expect(page.locator("#subtotal")).toContainText("$9,400");
  await page.locator("#next").click();
  await expect(page.locator("#result")).toContainText("$9,400");
  await page.getByRole("button", { name: /Preview sales/ }).click();
  const reference = await page.locator("#ref").innerText();
  expect(reference).toMatch(/^DEMO-[A-F0-9]{16}$/);
  await page.locator("#back").click();
  await page.locator("#next").click();
  await page.getByRole("button", { name: /Preview sales/ }).click();
  await expect(page.locator("#ref")).toHaveText(reference);
});

// Independent expectations in checkbox order, with guide-ons as the lowest bit.
const totals = [
  "9,400",
  "9,850",
  "9,750",
  "10,200",
  "12,200",
  "12,650",
  "12,550",
  "13,000",
  "10,600",
  "11,050",
  "10,950",
  "11,400",
  "13,400",
  "13,850",
  "13,750",
  "14,200",
];

test("all accessory combinations agree across subtotal, estimate and export", async ({
  page,
}) => {
  await page.locator("#sample").click();
  await advance(page, 4);
  const options = page.getByRole("checkbox");
  await expect(options).toHaveCount(4);
  for (const [mask, total] of totals.entries()) {
    await test.step("CAD $" + total, async () => {
      for (let i = 0; i < 4; i++) {
        await options.nth(i).setChecked(Boolean(mask & (1 << i)));
      }
      await expect(page.locator("#subtotal")).toContainText("$" + total);
      await page.locator("#next").click();
      await expect(page.locator("#result strong")).toHaveText("$" + total);
      const cells = (await page.locator("#excelRow").inputValue()).split("\t");
      expect(cells).toHaveLength(25);
      expect(
        cells
          .slice(20)
          .map(Number)
          .reduce((a, b) => a + b),
      ).toBe(Number(total.replace(",", "")));
      if (mask === 15) {
        expect(cells).toEqual([
          expect.stringMatching(/^DEMO-[A-F0-9]{16}$/),
          "Sam Lake",
          "705-555-0142",
          "sam@example.com",
          "Lake Muskoka",
          "Bracebridge",
          "June",
          "2024",
          "Sea-Doo",
          "Spark",
          "Unknown",
          "Unknown",
          "4",
          "3",
          "Sand",
          "Not sure",
          "Beside a dock",
          "",
          "Not sure",
          "SunLift SL2",
          "9400",
          "450",
          "350",
          "2800",
          "1200",
        ]);
      }
      await page.locator("#back").click();
    });
  }
});

test("required contact fields and invalid year block progress", async ({
  page,
}) => {
  await page.locator("#next").click();
  await expect(page.locator('[name="customer"]')).toBeFocused();
  await page.locator("#sample").click();
  await page.locator('[name="email"]').fill("bad-address");
  await page.locator("#next").click();
  await expect(page.locator('[name="email"]')).toBeFocused();
  await page.locator("#sample").click();
  await advance(page, 1);
  await page.locator('[name="year"]').fill("1899");
  await page.locator("#next").click();
  await expect(page.locator('[name="year"]')).toBeFocused();
});

test("search, changed make and custom model preserve the generic estimate", async ({
  page,
}) => {
  await page.locator("#sample").click();
  await page.locator("#lakeValue").click();
  await page.locator("#search").fill("Laké-Muskoka");
  await page.getByRole("button", { name: "Lake Muskoka", exact: true }).click();
  await advance(page, 1);
  await page.locator("#makeValue").click();
  await page.getByRole("button", { name: "Yamaha", exact: true }).click();
  await expect(page.locator('[name="model"]')).toHaveValue("");
  await page.locator("#next").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.locator("#custom").click();
  await page.locator("#search").fill("Custom 22");
  await page.locator("#search").press("Enter");
  await advance(page, 1);
  await page.locator('[name="depth"]').fill("");
  await page.locator('[name="low"]').fill("");
  await advance(page, 1);
  await expect(page.locator('[name="month"] option')).toHaveText([
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
  ]);
  await advance(page, 1);
  await page.locator("#next").click();
  await expect(page.locator("#result")).toContainText("2024 Yamaha Custom 22");
  await expect(page.locator("#result")).toContainText("Boat lift");
  await expect(page.locator("#result strong")).toHaveText("$9,400");
  const cells = (await page.locator("#excelRow").inputValue()).split("\t");
  expect(cells.slice(10, 14)).toEqual([
    "Unknown",
    "Unknown",
    "Unknown",
    "Unknown",
  ]);
});

test("print preview includes the estimate and excludes controls", async ({
  page,
}) => {
  await page.locator("#sample").click();
  await advance(page, 4);
  await page.locator("#next").click();
  await page.locator("#sales").click();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("#summary")).toBeVisible();
  await expect(page.locator("#excel")).toBeHidden();
  await expect(page.locator("#next")).toBeHidden();
  const pdf = await page.pdf();
  expect(pdf.subarray(0, 4).toString()).toBe("%PDF");
});

test("wizard fits the viewport and safely exports a formula-like name", async ({
  page,
}) => {
  await page.locator("#sample").click();
  await page.locator('[name="customer"]').fill("=1+1");
  for (let step = 0; step < 6; step++) {
    await expect(page.locator("fieldset:visible")).toHaveCount(1);
    const fits = await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    );
    expect(fits, "horizontal overflow at step " + (step + 1)).toBe(true);
    if (step < 5) await page.locator("#next").click();
  }
  await expect(page.locator("#saveState")).toContainText("off");
  await page.locator("#sales").click();
  expect((await page.locator("#excelRow").inputValue()).split("\t")[1]).toBe(
    "'=1+1",
  );
  await page.locator("#next").click();
  await expect(page.locator('[name="customer"]')).toHaveValue("");
});
