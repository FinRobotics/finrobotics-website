/**
 * Build-time renderer used by scripts/prerender.mjs (not shipped to the browser).
 * Renders a page to HTML in a given language so search engines and link previews
 * see real content and the right <head> without running JavaScript.
 */
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import i18n from "./i18n";
import App from "./App";
import { LANGUAGES, localizedPath, type Lang } from "./i18n/languages";
import { OG_LOCALES, PAGES, absoluteUrl, alternates, pageHead } from "./i18n/pages";

export { LANGUAGES, PAGES, OG_LOCALES, localizedPath, absoluteUrl, alternates };

export async function render(lang: Lang, path: string) {
  await i18n.changeLanguage(lang);
  const url = localizedPath(lang, path);
  const html = renderToString(
    <Router ssrPath={url}>
      <App />
    </Router>
  );
  return { url, html, head: pageHead(i18n.getFixedT(lang), path) };
}
