import type { TFunction } from "i18next";
import { DEFAULT_LANG, LANGUAGES, localizedPath, type Lang } from "./languages";

export const SITE_URL = "https://finrobotics.de";
export const OG_IMAGE_URL = `${SITE_URL}/images/og-image.png`;

/**
 * Every public page, in every language. Used for the browser tab title, the
 * pre-rendered HTML files (scripts/prerender.mjs) and the sitemap.
 * `titleKey` is the translation used as the page title ("<title>: FinRobotics");
 * the home page uses meta.title instead.
 */
export const PAGES = [
  { path: "/", titleKey: null, priority: 1.0 },
  { path: "/kontakt", titleKey: "nav.contact", priority: 0.8 },
  { path: "/ueber-uns", titleKey: "nav.aboutUs", priority: 0.7 },
  { path: "/impressum", titleKey: "footer.imprint", priority: 0.3 },
  { path: "/datenschutz", titleKey: "footer.privacy", priority: 0.3 },
  { path: "/agb", titleKey: "footer.terms", priority: 0.3 },
] as const;

export const OG_LOCALES: Record<Lang, string> = { de: "de_DE", en: "en_GB", it: "it_IT" };

export interface PageHead {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
}

/** Title and descriptions for one page in the language of `t`. Unknown paths get the home page values. */
export function pageHead(t: TFunction, path: string): PageHead {
  const page = PAGES.find((p) => p.path === path);
  if (!page || !page.titleKey) {
    return {
      title: t("meta.title"),
      description: t("meta.description"),
      keywords: t("meta.keywords"),
      ogTitle: t("meta.ogTitle"),
      ogDescription: t("meta.ogDescription"),
      twitterTitle: t("meta.twitterTitle"),
      twitterDescription: t("meta.twitterDescription"),
    };
  }
  const title = `${t(page.titleKey)}: FinRobotics`;
  const ogDescription = t("meta.ogDescription");
  return { title, description: t("meta.description"), keywords: t("meta.keywords"), ogTitle: title, ogDescription, twitterTitle: title, twitterDescription: ogDescription };
}

/** Absolute URL of a page in a language, e.g. https://finrobotics.de/en/kontakt */
export function absoluteUrl(lang: Lang, path: string): string {
  return SITE_URL + localizedPath(lang, path);
}

/** hreflang alternates for a page: one per language plus x-default (German). */
export function alternates(path: string): { hreflang: string; href: string }[] {
  return [
    ...LANGUAGES.map((lang) => ({ hreflang: lang, href: absoluteUrl(lang, path) })),
    { hreflang: "x-default", href: absoluteUrl(DEFAULT_LANG, path) },
  ];
}
