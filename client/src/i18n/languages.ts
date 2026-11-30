export const LANGUAGES = ["de", "en", "it"] as const;
export type Lang = (typeof LANGUAGES)[number];

/** German lives at the bare URL (e.g. /kontakt); other languages get a prefix (/en/kontakt). */
export const DEFAULT_LANG: Lang = "de";

export function isLang(value: string | undefined): value is Lang {
  return !!value && (LANGUAGES as readonly string[]).includes(value);
}

/** Reads the language from an absolute URL path such as "/en/kontakt". */
export function langFromPath(pathname: string): Lang {
  const first = pathname.split("/")[1];
  return isLang(first) ? first : DEFAULT_LANG;
}

/**
 * Builds the absolute URL of a page in a given language.
 * `path` is the language-independent page path, e.g. "/" or "/kontakt".
 */
export function localizedPath(lang: Lang, path: string): string {
  const page = path === "/" ? "" : path;
  if (lang === DEFAULT_LANG) return page || "/";
  // "/en/" (not "/en") for the home page, matching how nested <Link href="/"> resolves.
  return `/${lang}${page || "/"}`;
}
