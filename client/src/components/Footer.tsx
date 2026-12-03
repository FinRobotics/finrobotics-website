import { Link } from "wouter";
import { Linkedin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LogoMark } from "@/components/icons";
import { Separator } from "@/components/ui/separator";
import { scrollToHash } from "@/lib/scrollToHash";
import { CONTACT } from "@/lib/contact";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  const footerLinks = {
    navigation: [
      { href: "/", label: t("footer.home") },
      { href: "/ueber-uns", label: t("nav.aboutUs") },
      { href: "/#fuer-unternehmen", label: t("nav.forBusinesses") },
      { href: "/kontakt", label: t("nav.contact") },
    ],
    rechtliches: [
      { href: "/impressum", label: t("footer.imprint") },
      { href: "/datenschutz", label: t("footer.privacy") },
      { href: "/agb", label: t("footer.terms") },
    ],
  };

  return (
    <footer className="bg-muted/30">
      <Separator />
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <LogoMark />
              <span className="text-lg font-semibold text-foreground">FinRobotics</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              {t("footer.tagline")}
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {t("common.cta.book")}
              </a>
            </div>
            <div className="flex gap-3 mt-4">
              <a
                href="https://linkedin.com/in/paulpronobis"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md bg-muted hover:bg-muted/80 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4 text-muted-foreground" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer.navigation")}</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    onClick={() => scrollToHash(link.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer.legal")}</h4>
            <ul className="space-y-3">
              {footerLinks.rechtliches.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => scrollToHash(link.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />
        <p className="text-sm text-muted-foreground">
          {t("footer.copyright", { year: currentYear })}
        </p>
      </div>
    </footer>
  );
}
