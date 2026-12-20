import { test, expect } from "@playwright/test";
import * as fs from "node:fs";
import path from "node:path";

const routes = JSON.parse(
  fs.readFileSync(path.join("playwright", ".cache", "routes.json"), "utf8"),
) as string[];

test.describe("all pages", () => {
  for (const route of routes) {
    test.describe(`for page /${route}`, () => {
      test("loads", async ({ page }) => {
        const jsErrors: string[] = [];
        const consoleErrors: string[] = [];

        // 1. Catch uncaught page exceptions (e.g., ReferenceError, TypeError)
        page.on("pageerror", (error) => {
          jsErrors.push(error.message);
        });

        // 2. Optional: Catch explicit console.error() calls
        page.on("console", (msg) => {
          if (msg.type() === "error") {
            consoleErrors.push(msg.text());
          }
        });

        const response = await page.goto("/" + route);
        expect(response?.ok()).toBeTruthy();

        await page.waitForLoadState("networkidle");

        expect(
          jsErrors,
          `Uncaught JS errors: ${jsErrors.join(", ")}`,
        ).toHaveLength(0);
        expect(
          consoleErrors,
          `Console errors: ${consoleErrors.join(", ")}`,
        ).toHaveLength(0);
      });

      test("screenshot", { tag: "@visual-regression" }, async ({ page }) => {
        test.skip(
          !process.env.TEST_VISUAL_REGRESSIONS,
          "TEST_VISUAL_REGRESSIONS is not set",
        );

        await page.goto("/" + route);
        await page.waitForLoadState("networkidle");
        await expect(page).toHaveScreenshot(`screenshot-${route}.png`, {
          fullPage: true,
        });
      });

      test("aria-snapshot", async ({ page }) => {
        await page.goto("/" + route);
        await expect(page).toMatchAriaSnapshot({ name: `aria-${route}.yml` });
      });

      test("no missing i18n", async ({ page }) => {
        await page.goto("/" + route);
        await page.waitForLoadState("networkidle");

        const content = await page.content({ includeShadow: true });
        const matches = [
          ...content
            .matchAll(/\[\[MISSING\[\[(.*?)]]MISSING]]/g)
            .map((x) => x[1]),
        ];
        expect(matches).toHaveLength(0);
      });
    });
  }
});
