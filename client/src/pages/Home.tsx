import { Link } from "wouter";
import HeroChatbot from "@/components/HeroChatbot";
import BusinessSection from "@/components/home/BusinessSection";
import TeamTeaser from "@/components/home/TeamTeaser";
import { CONTACT } from "@/lib/contact";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  CalendarCheck,
  Check,
  Clock,
  FileText,
  Globe,
  Lock,
  Mail,
  MessageSquare,
  Send,
  Server,
  Shield,
  UserPlus,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ParseKeys } from "i18next";

const painIcons = [FileText, MessageSquare, Clock];

const onboardingIcons = [UserPlus, MessageSquare, Bot];

const agentFeatureIcons = [Send, MessageSquare, Bot, Users];

const securityIcons = [Globe, Shield, BadgeCheck, Lock, Server];

export default function Home() {
  const { t } = useTranslation();
  const list = <T,>(key: ParseKeys<"translation", { returnObjects: true }>) => t(key as never, { returnObjects: true }) as unknown as T[];

  const painPoints = painIcons.map((icon, i) => ({
    icon,
    ...list<{ title: string; description: string }>("taxAdvisors.pain.items")[i],
  }));
  const onboardingSteps = onboardingIcons.map((icon, i) => ({
    step: String(i + 1),
    icon,
    ...list<{ title: string; description: string; details: string[] }>("taxAdvisors.onboarding.steps")[i],
  }));
  const agentFeatures = agentFeatureIcons.map((icon, i) => ({
    icon,
    ...list<{ title: string; description: string }>("taxAdvisors.features.items")[i],
  }));
  const securityFeatures = securityIcons.map((icon, i) => ({
    icon,
    title: list<string>("taxAdvisors.security.items")[i],
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30">
          <div className="container py-16 md:py-24 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm font-medium mb-6">
                  <Bot className="h-4 w-4" />
                  {t("taxAdvisors.hero.badge")}
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
                  {t("taxAdvisors.hero.title")}
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
                  {t("taxAdvisors.hero.subtitle")}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button size="lg" asChild>
                    <a href={CONTACT.bookingUrl} target="_blank" rel="noopener noreferrer">
                      <CalendarCheck className="mr-2 h-4 w-4" />
                      {t("common.cta.book")}
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/kontakt">
                      <Mail className="mr-2 h-4 w-4" />
                      {t("common.cta.contact")}
                    </Link>
                  </Button>
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="trust-badge">
                    <BadgeCheck className="h-4 w-4 text-secondary" />
                    {t("taxAdvisors.hero.badges.gobd")}
                  </div>
                  <div className="trust-badge">
                    <BadgeCheck className="h-4 w-4 text-secondary" />
                    {t("common.badges.datev")}
                  </div>
                  <div className="trust-badge">
                    <Shield className="h-4 w-4 text-secondary" />
                    {t("common.badges.gdpr")}
                  </div>
                  <div className="trust-badge">
                    <Server className="h-4 w-4 text-secondary" />
                    {t("taxAdvisors.hero.badges.servers")}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex justify-center lg:justify-end w-full"
              >
                <HeroChatbot />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section bg-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("taxAdvisors.pain.title")}</h2>
              <p className="section-subtitle mx-auto">
                {t("taxAdvisors.pain.subtitle")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {painPoints.map((pain, index) => (
                <motion.div
                  key={pain.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <pain.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{pain.title}</h3>
                      <p className="text-sm text-muted-foreground">{pain.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="loesung" className="section scroll-mt-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("taxAdvisors.features.title")}</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {agentFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-8"
            >
              <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-2">
                {t("taxAdvisors.communication.title")}
              </h3>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8 items-stretch">
              <Card className="border-secondary/20 shadow-lg">
                <CardContent className="p-0 overflow-hidden">
                  <div className="bg-primary text-primary-foreground px-4 py-3">
                    <p className="text-sm font-semibold">{t("taxAdvisors.communication.approval.badge")}</p>
                    <p className="text-xs text-primary-foreground/80">{t("taxAdvisors.communication.approval.status")}</p>
                  </div>
                  <div className="p-4 space-y-3 min-h-[280px]">
                    <p className="text-sm font-medium">{t("taxAdvisors.communication.approval.title")}</p>
                    <p className="text-sm text-muted-foreground">{t("taxAdvisors.communication.approval.body")}</p>
                    <p className="text-xs text-muted-foreground">{t("taxAdvisors.communication.approval.to")}</p>
                    <div className="flex gap-2 pt-2">
                      <span className="text-xs px-3 py-1.5 rounded-md bg-secondary text-white">{t("taxAdvisors.communication.approval.approve")}</span>
                      <span className="text-xs px-3 py-1.5 rounded-md bg-muted">{t("taxAdvisors.communication.approval.reject")}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="p-0 overflow-hidden">
                  <div className="bg-muted/60 border-b px-4 py-3">
                    <p className="text-xs text-muted-foreground">{t("taxAdvisors.communication.email.fromLabel")}</p>
                    <p className="text-sm font-medium">buchhaltung@kanzlei-mueller.finrobotics.de</p>
                    <p className="text-xs text-muted-foreground mt-2">{t("taxAdvisors.communication.email.subjectLabel")}</p>
                    <p className="text-sm font-medium">{t("taxAdvisors.communication.email.subject")}</p>
                  </div>
                  <div className="p-4 text-sm text-foreground space-y-3 min-h-[280px]">
                    <p>{t("taxAdvisors.communication.email.greeting")}</p>
                    <p>{t("taxAdvisors.communication.email.body1")}</p>
                    <p>{t("taxAdvisors.communication.email.body2")}</p>
                    <p>
                      {t("taxAdvisors.communication.email.closing")}<br />
                      {t("taxAdvisors.communication.onBehalf")}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <p className="text-center text-muted-foreground mt-8">
              {t("taxAdvisors.communication.channelNote")}
            </p>
          </div>
        </section>

        <section id="ablauf" className="section bg-muted/30 scroll-mt-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("taxAdvisors.onboarding.title")}</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {onboardingSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                          {step.step}
                        </div>
                        <div className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center">
                          <step.icon className="h-4 w-4 text-secondary" />
                        </div>
                      </div>
                      <h3 className="font-semibold mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                      <ul className="space-y-1.5">
                        {step.details.map((detail) => (
                          <li key={detail} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Check className="h-3.5 w-3.5 text-secondary" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="vertrauen" className="section bg-primary text-primary-foreground scroll-mt-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">{t("taxAdvisors.security.title")}</h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {securityFeatures.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="rounded-xl border border-white/20 bg-white/5 p-5 text-center"
                >
                  <item.icon className="h-6 w-6 mx-auto mb-3" />
                  <p className="text-sm font-medium text-primary-foreground/90">{item.title}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <TeamTeaser />

        <section id="pilot" className="section bg-primary text-primary-foreground scroll-mt-16">
          <div className="container text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">{t("taxAdvisors.cta.title")}</h2>
              <p className="text-primary-foreground/80 mb-8 text-lg">
                {t("taxAdvisors.cta.text")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <a href={CONTACT.bookingUrl} target="_blank" rel="noopener noreferrer">
                    <CalendarCheck className="mr-2 h-4 w-4" />
                    {t("common.cta.book")}
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <Link href="/kontakt">
                    {t("common.cta.contact")} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <BusinessSection />
      </main>

      <Footer />
    </div>
  );
}
