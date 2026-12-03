import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { LogoMark } from "@/components/icons";
import { CONTACT } from "@/lib/contact";
import { scrollToHash } from "@/lib/scrollToHash";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const [hash, setHash] = useState("");
  const { t } = useTranslation();

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [location]);

  const navLinks = [
    { href: "/ueber-uns", label: t("nav.aboutUs") },
    { href: "/#fuer-unternehmen", label: t("nav.forBusinesses") },
  ];

  const isActive = (href: string) => {
    if (href.includes("#")) {
      const [path, id] = href.split("#");
      const onPage = location === path || location === `${path}/` || (path === "/" && (location === "/" || location === ""));
      return onPage && hash === `#${id}`;
    }
    return location === href;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <LogoMark />
          <span className="text-xl font-semibold text-foreground">FinRobotics</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => scrollToHash(link.href)}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive(link.href) ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
          <Button variant="ghost" size="sm" asChild>
            <Link href="/kontakt">{t("nav.contact")}</Link>
          </Button>
          <Button size="sm" asChild>
            <a href={CONTACT.bookingUrl} target="_blank" rel="noopener noreferrer">
              <CalendarCheck className="mr-2 h-4 w-4" />
              {t("common.cta.book")}
            </a>
          </Button>
          <a
            href={CONTACT.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4" />
            {CONTACT.phoneDisplay}
          </a>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={t("nav.toggleMenu")}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-background"
          >
            <nav className="container py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setIsMenuOpen(false);
                    scrollToHash(link.href);
                  }}
                  className={`text-sm font-medium py-2 ${
                    isActive(link.href) ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <LanguageSwitcher
                  className="justify-center pb-2"
                  onSelect={() => setIsMenuOpen(false)}
                />
                <Button variant="outline" size="sm" asChild>
                  <Link href="/kontakt" onClick={() => setIsMenuOpen(false)}>
                    {t("nav.contact")}
                  </Link>
                </Button>
                <Button size="sm" asChild>
                  <a href={CONTACT.bookingUrl} target="_blank" rel="noopener noreferrer">
                    <CalendarCheck className="mr-2 h-4 w-4" />
                    {t("common.cta.book")}
                  </a>
                </Button>
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-center justify-center gap-2 text-sm font-medium text-foreground py-2"
                >
                  <Phone className="h-4 w-4" />
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
