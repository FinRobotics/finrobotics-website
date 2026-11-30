import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import deCommon from "@/locales/de.json";
import enCommon from "@/locales/en.json";
import itCommon from "@/locales/it.json";
// Per-page text lives in its own files (locales/pages/<page>/<lang>.json) and is
// mounted under that page's key, e.g. t("taxAdvisors.hero.title").
import taxAdvisorsDe from "@/locales/pages/taxAdvisors/de.json";
import taxAdvisorsEn from "@/locales/pages/taxAdvisors/en.json";
import taxAdvisorsIt from "@/locales/pages/taxAdvisors/it.json";
import aboutDe from "@/locales/pages/about/de.json";
import aboutEn from "@/locales/pages/about/en.json";
import aboutIt from "@/locales/pages/about/it.json";
import contactDe from "@/locales/pages/contact/de.json";
import contactEn from "@/locales/pages/contact/en.json";
import contactIt from "@/locales/pages/contact/it.json";
import notFoundDe from "@/locales/pages/notFound/de.json";
import notFoundEn from "@/locales/pages/notFound/en.json";
import notFoundIt from "@/locales/pages/notFound/it.json";
import { DEFAULT_LANG, LANGUAGES, langFromPath } from "./languages";

const de = { ...deCommon, taxAdvisors: taxAdvisorsDe, about: aboutDe, contact: contactDe, notFound: notFoundDe };
const en = { ...enCommon, taxAdvisors: taxAdvisorsEn, about: aboutEn, contact: contactEn, notFound: notFoundEn };
const it = { ...itCommon, taxAdvisors: taxAdvisorsIt, about: aboutIt, contact: contactIt, notFound: notFoundIt };

export const resources = {
  de: { translation: de },
  en: { translation: en },
  it: { translation: it },
} as const;

i18n.use(initReactI18next).init({
  resources,
  // Start in the language of the URL so the first render is already correct.
  lng: typeof window !== "undefined" ? langFromPath(window.location.pathname) : DEFAULT_LANG,
  fallbackLng: DEFAULT_LANG,
  supportedLngs: [...LANGUAGES],
  interpolation: { escapeValue: false }, // React already escapes output
  returnNull: false,
});

export default i18n;
