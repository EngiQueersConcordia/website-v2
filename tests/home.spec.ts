import { describe, expect } from "vitest";
import { images } from "../src/data/home/gallery";
import { test } from "./fixtures";
import type { ParseKeys } from "i18next";
import { languages } from "../src/i18n";

describe.for(images)("images (%s)", ([image_name]) => {
  test.for(Object.keys(languages))(
    "has alt text in %s",
    async (language, { i18n }) => {
      await i18n.changeLanguage(language);

      const key = `home:images.${image_name}`;
      expect(i18n.exists(key), `Key ${key} does not exist`).toBeTruthy();

      /* eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion */
      const value = i18n.t(key as ParseKeys, "") as string;
      console.log(key, i18n.exists(key), value);
      expect(value, `Key ${key} is invalid: ${value}`).not.toBeOneOf([
        "TODO",
        "",
      ]);
    },
  );
});
