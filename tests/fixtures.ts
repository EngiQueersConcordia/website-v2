import { test as baseTest } from "vitest";
import { initI18n } from "../src/i18n";

export const test = baseTest.extend("i18n", async () => initI18n());
