import "i18next";
import type { resources } from "./index";

// Makes t("...") keys type-checked against the German text, so a typo fails `pnpm check`.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: (typeof resources)["de"]["translation"] };
  }
}
