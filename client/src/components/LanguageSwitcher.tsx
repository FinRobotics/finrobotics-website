import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { LANGUAGES, localizedPath } from "@/i18n/languages";
import { cn } from "@/lib/utils";

/**
 * DE · EN · IT links that open the same page in another language.
 * Real links (not just buttons), so they can be opened in a new tab and crawled.
 */
export default function LanguageSwitcher({
  className,
  onSelect,
}: {
  className?: string;
  onSelect?: () => void;
}) {
  const { t, i18n } = useTranslation();
  // Inside a language route this is the page path without the language prefix, e.g. "/kontakt".
  const [location] = useLocation();

  return (
    <nav aria-label={t("language.switcherLabel")} className={cn("flex items-center gap-1", className)}>
      {LANGUAGES.map((lang) => {
        const active = i18n.language === lang;
        return (
          <Link
            key={lang}
            // "~" makes the path absolute, escaping the current language prefix.
            href={`~${localizedPath(lang, location)}`}
            hrefLang={lang}
            lang={lang}
            title={t(`language.names.${lang}`)}
            aria-current={active ? "true" : undefined}
            onClick={onSelect}
            className={cn(
              "rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wide transition-colors",
              active
                ? "bg-secondary/10 text-secondary"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}
          >
            {lang}
          </Link>
        );
      })}
    </nav>
  );
}
