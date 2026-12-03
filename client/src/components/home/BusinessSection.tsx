import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { ParseKeys } from "i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/contact";
import { Link } from "wouter";
import { Camera, Building2, Bot, BarChart3, MessageSquare, FileOutput, Check, ArrowRight, Shield } from "lucide-react";

/**
 * "Für Unternehmen": what the tax firm's clients (businesses) experience, on the home page.
 * Reached from the header link "/#fuer-unternehmen".
 */
export default function BusinessSection() {
  const { t } = useTranslation();
  const list = <T,>(key: ParseKeys<"translation", { returnObjects: true }>) => t(key as never, { returnObjects: true }) as unknown as T[];

  return (
    <section id="fuer-unternehmen" className="section bg-muted/30 scroll-mt-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("home.problem.title")}</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch relative">
              {/* Pfeil zwischen den Karten (Desktop) */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-card border border-border shadow-lg items-center justify-center">
                <ArrowRight className="h-5 w-5 text-secondary" />
              </div>

              {/* Linke Karte: Ohne FinRobotics */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="h-full border-border bg-card/80">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                        <span className="text-destructive text-sm font-bold">✕</span>
                      </div>
                      <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">{t("home.problem.without.label")}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-5">
                      {t("home.problem.without.heading")}
                    </h3>
                    <ul className="space-y-3">
                      {list<string>("home.problem.without.items").map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-destructive text-xs">✕</span>
                          </div>
                          <span className="text-muted-foreground text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Vertikaler Pfeil (Mobile) */}
              <div className="flex md:hidden justify-center -my-2">
                <div className="w-10 h-10 rounded-full bg-card border border-border shadow-lg flex items-center justify-center">
                  <svg className="h-4 w-4 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </div>

              {/* Rechte Karte: Mit FinRobotics */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="h-full border-secondary/30 bg-gradient-to-br from-secondary to-secondary/85 shadow-lg md:translate-y-[-4px]">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                        <Check className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-white/80 uppercase tracking-wide">{t("home.problem.with.label")}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-5">
                      {t("home.problem.with.heading")}
                    </h3>
                    <ul className="space-y-3">
                      {list<string>("home.problem.with.items").map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="h-3 w-3 text-white" />
                          </div>
                          <span className="text-white/90 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>

      <div className="container mt-16">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-start">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">{t("home.features.title")}</h3>
            <p className="text-muted-foreground mb-10">{t("home.features.subtitle")}</p>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              {[
                Camera,
                Building2,
                Bot,
                BarChart3,
                MessageSquare,
                FileOutput,
              ]
                .map((icon, i) => ({ icon, ...list<{ title: string; text: string }>("home.features.items")[i] }))
                .map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-1 text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Rechtlicher Hinweis */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10"
            >
              <p className="text-xs text-muted-foreground/70">
                <Shield className="inline h-3.5 w-3.5 mr-1 -mt-0.5" />
                {t("home.deliverables.legalNote")}
              </p>
            </motion.div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="rounded-xl border border-border bg-background p-6 max-w-md w-full">
              <h3 className="text-lg font-semibold text-foreground mb-2">{t("home.chatCta.title")}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t("home.chatCta.text")}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild>
                  <a href={CONTACT.bookingUrl} target="_blank" rel="noopener noreferrer">
                    {t("common.cta.book")}
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/kontakt">
                    {t("common.cta.contact")}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-14"
            >
              <h2 className="section-title">{t("home.faq.title")}</h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-3xl mx-auto"
            >
              <Accordion type="single" collapsible className="w-full">
                {list<{ q: string; a: string }>("home.faq.items").map((item, i) => (
                  <AccordionItem key={i} value={`faq-${i + 1}`}>
                    <AccordionTrigger className="text-base font-medium text-foreground">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>

            {/* Nächster Schritt für Unternehmen (sie kommen über ihre Kanzlei) */}
            <div className="max-w-3xl mx-auto mt-12 rounded-xl border border-border bg-background p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-1">{t("home.businessCta.title")}</h3>
                <p className="text-muted-foreground text-sm">{t("home.businessCta.text")}</p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/kontakt">
                  {t("common.cta.contact")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
      </div>
    </section>
  );
}
