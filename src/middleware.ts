import { initI18n } from "./i18n";
import { defineMiddleware } from "astro/middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  context.locals.i18n = await initI18n(context);

  return next();
});
