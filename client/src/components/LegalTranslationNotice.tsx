import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Info } from "lucide-react";
import { DEFAULT_LANG } from "@/i18n/languages";

/**
 * Shown at the top of translated legal pages: the German text is the binding one.
 * `germanPath` is the page's path, e.g. "/impressum"; renders nothing on German pages.
 */
export default function LegalTranslationNotice({ germanPath }: { germanPath: string }) {
  const { t, i18n } = useTranslation();
  if (i18n.language === DEFAULT_LANG) return null;

  return (
    <div className="mb-8 flex items-start gap-3 rounded-lg border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
      <Info className="h-4 w-4 flex-shrink-0 mt-0.5 text-secondary" />
      <p>
        {t("legal.translationNotice")}{" "}
        <Link href={`~${germanPath}`} hrefLang="de" className="text-secondary underline underline-offset-2">
          {t("legal.germanVersion")}
        </Link>
      </p>
    </div>
  );
}
