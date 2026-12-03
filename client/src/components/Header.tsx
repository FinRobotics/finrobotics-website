import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, Phone, CalendarCheck } from "lucide-react";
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

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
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

        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label={t("nav.toggleMenu")}>
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col">
            <SheetHeader>
              <SheetTitle>{t("nav.toggleMenu")}</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    closeMenu();
                    scrollToHash(link.href);
                  }}
                  className={`text-sm font-medium py-2 ${
                    isActive(link.href) ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Separator />
              <LanguageSwitcher className="justify-center" onSelect={closeMenu} />
              <Button variant="outline" size="sm" asChild>
                <Link href="/kontakt" onClick={closeMenu}>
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
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      <Separator />
    </header>
  );
}
