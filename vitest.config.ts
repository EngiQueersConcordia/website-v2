import { getViteConfig } from "astro/config";
import { configDefaults } from "vitest/config";

export default getViteConfig({
  test: {
    // Vitest configuration options
    dir: "tests",
    exclude: [...configDefaults.exclude, "e2e/*"],
  },
});
