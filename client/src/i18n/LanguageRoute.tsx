import { useLayoutEffect, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "wouter";
import type { Lang } from "./languages";
import { pageHead } from "./pages";

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute("content", content);
}

/**
 * Wraps the pages for one language: switches i18next to that language and keeps
 * <html lang>, the page title and meta descriptions in sync while navigating.
 * (The pre-rendered HTML already has the right values for the first load.)
 */
export function LanguageRoute({ lang, children }: { lang: Lang; children: ReactNode }) {
  const { i18n, t } = useTranslation();
  // Page path without the language prefix, e.g. "/kontakt".
  const [location] = useLocation();

  // Layout effect so the switch happens before the browser paints the new page.
  useLayoutEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
  }, [i18n, lang]);

  useLayoutEffect(() => {
    const head = pageHead(t, location);
    document.documentElement.lang = lang;
    document.title = head.title;
    setMeta('meta[name="description"]', head.description);
    setMeta('meta[property="og:title"]', head.ogTitle);
    setMeta('meta[property="og:description"]', head.ogDescription);
  }, [lang, t, i18n.language, location]);

  return <>{children}</>;
}
