import { build } from "astro";
import { test as setup } from "@playwright/test";
import * as fs from "node:fs";
import path from "node:path";

setup("Generate Routes", async () => {
  await build({
    logLevel: "silent",
    integrations: [
      {
        name: "Extract routes",
        hooks: {
          "astro:build:done": ({ pages }) => {
            fs.mkdirSync("playwright/.cache", { recursive: true });
            const pageList = pages.map((page) => page.pathname).sort();
            console.log("Route data generated", pageList);
            const pageData = JSON.stringify(pageList);
            fs.writeFileSync(
              path.join("playwright", ".cache", "routes.json"),
              pageData,
            );
          },
        },
      },
    ],
  });
});
