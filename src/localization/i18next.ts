import i18next from "i18next";

import { defaultNs } from "./locales/default-ns";

declare module "i18next" {
  interface CustomTypeOptions {
    resources: typeof defaultNs;
  }
}

i18next
  .init({
    lng: "en",
    resources: {
      en: defaultNs,
    },
  })
  .catch((e) => console.error("Error during i18next init", e));

export { i18next as i18nextDefault };
