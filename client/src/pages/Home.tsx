import { Link } from "wouter";
import AgentHubGraphic from "@/components/AgentHubGraphic";
import BusinessSection from "@/components/home/BusinessSection";
import FoundersSection from "@/components/home/FoundersSection";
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
  Eye,
  FileSearch,
  FileText,
  Globe,
  History,
  Lock,
  Mail,
  MessageSquare,
  Send,
  Server,
  Shield,
  ShieldCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTranslation, Trans } from "react-i18next";
import type { ParseKeys } from "i18next";

const painIcons = [FileText, MessageSquare, Clock];

const onboardingIcons = [UserPlus, MessageSquare, Bot];

const agentFeatureIcons = [Send, MessageSquare, Bot, Users];

const transparencyIcons = [FileSearch, Eye, History];

const securityIcons = [Globe, Shield, BadgeCheck, Lock, Server];

// Beispiel-Mandanten im Dashboard-Mockup (Namen bleiben unübersetzt)
const dashboardClients = ["Weber GmbH", "Schneider eK", "Meyer Consulting"];

type ComparisonValue = "hoursDays" | "threeMinutes" | "partial";

// Reihenfolge entspricht taxAdvisors.comparison.rows
const comparisonRows: { classic: boolean | ComparisonValue; finrobotics: boolean | ComparisonValue }[] = [
  { classic: false, finrobotics: true },
  { classic: false, finrobotics: true },
  { classic: false, finrobotics: true },
  { classic: false, finrobotics: true },
  { classic: "hoursDays", finrobotics: "threeMinutes" },
  { classic: false, finrobotics: true },
  { classic: "partial", finrobotics: true },
];

export default function Home() {
  const { t } = useTranslation();
  // Arrays (lists, cards) stored in the translation files.
  const list = <T,>(key: ParseKeys<"translation", { returnObjects: true }>) => t(key as never, { returnObjects: true }) as unknown as T[];
  const comparisonCell = (value: boolean | ComparisonValue) =>
    typeof value === "boolean" ? value : t(`taxAdvisors.comparison.values.${value}`);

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
  const transparencyFeatures = transparencyIcons.map((icon, i) => ({
    icon,
    ...list<{ title: string; description: string; example: string }>("taxAdvisors.transparency.items")[i],
  }));
  const securityFeatures = securityIcons.map((icon, i) => ({
    icon,
    title: list<string>("taxAdvisors.security.items")[i],
  }));
  const comparisonFeatures = list<string>("taxAdvisors.comparison.rows");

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
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white" asChild>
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
                className="flex justify-center lg:justify-end"
              >
                <Card className="w-full max-w-md border-secondary/20 shadow-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <div className="h-8 w-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <Bot className="h-4 w-4 text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{t("taxAdvisors.hero.dashboard.title")}</p>
                        <p className="text-xs text-muted-foreground">{t("taxAdvisors.hero.dashboard.subtitle")}</p>
                      </div>
                      <span className="ml-auto text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                        {t("taxAdvisors.hero.dashboard.live")}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {list<{ channel: string; status: string }>("taxAdvisors.hero.dashboard.entries")
                        .map((entry, i) => ({ name: dashboardClients[i], ...entry }))
                        .map((entry, index) => (
                        <div key={index} className="rounded-lg bg-muted/40 border p-3">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium">{entry.name}</p>
                            <span className="text-[11px] text-secondary font-medium">{entry.channel}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{entry.status}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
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

        <section className="section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("taxAdvisors.communication.title")}</h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8 items-stretch">
              <Card className="border-[#25D366]/30 shadow-lg">
                <CardContent className="p-0 overflow-hidden">
                  <div className="bg-[#128C7E] text-white px-4 py-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">{t("taxAdvisors.communication.onBehalf")}</p>
                      <p className="text-xs text-white/80">{t("taxAdvisors.communication.whatsapp.lastSeen")}</p>
                    </div>
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="bg-[#ECE5DD] p-4 space-y-3 min-h-[280px]">
                    <div className="max-w-[85%] ml-auto bg-[#DCF8C6] rounded-xl rounded-br-sm px-3 py-2 text-sm shadow-sm">
                      {t("taxAdvisors.communication.whatsapp.request")}
                    </div>
                    <div className="max-w-[85%] bg-white rounded-xl rounded-bl-sm px-3 py-2 text-sm shadow-sm">
                      {t("taxAdvisors.communication.whatsapp.attachment")}
                    </div>
                    <div className="max-w-[85%] ml-auto bg-[#DCF8C6] rounded-xl rounded-br-sm px-3 py-2 text-sm shadow-sm">
                      {t("taxAdvisors.communication.whatsapp.confirmation")}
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
                    <p>
                      {t("taxAdvisors.communication.email.body1")}
                    </p>
                    <p>
                      {t("taxAdvisors.communication.email.body2")}
                    </p>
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

        <section className="section bg-muted/30">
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

        <section className="section">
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

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          </div>
        </section>

        {/* Agent-Hub: alles, womit der Agent verbunden ist */}
        <section className="section">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-foreground">
                  {t("home.taxAdvisorTeaser.title")}
                </h2>
                <p className="text-muted-foreground">{t("home.taxAdvisorTeaser.text")}</p>
              </div>
              <div className="flex justify-center">
                <AgentHubGraphic />
              </div>
            </div>
          </div>
        </section>

        {/* Transparenz Section */}
        <section className="section bg-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("taxAdvisors.transparency.title")}</h2>
              <p className="section-subtitle mx-auto">
                {t("taxAdvisors.transparency.subtitle")}
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-10 items-start">
              {/* Left: 3 Feature Cards */}
              <div className="space-y-5">
                {transparencyFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                            <feature.icon className="h-5 w-5 text-secondary" />
                          </div>
                          <div>
                            <h3 className="font-semibold mb-1.5">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{feature.description}</p>
                            <p className="text-xs text-secondary font-medium italic">→ {feature.example}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Right: Mockup Booking Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="border-secondary/20 shadow-2xl overflow-hidden">
                  <CardContent className="p-0">
                    {/* Card Header */}
                    <div className="bg-secondary/5 border-b px-5 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-secondary" />
                        <span className="text-sm font-semibold">{t("taxAdvisors.transparency.mockup.title")}</span>
                      </div>
                      <Badge variant="secondary" className="text-[11px] font-semibold">
                        {t("taxAdvisors.transparency.mockup.status")}
                      </Badge>
                    </div>

                    <div className="p-5 space-y-5">
                      {/* Booking Summary */}
                      <div className="rounded-lg border bg-muted/30 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{t("taxAdvisors.transparency.mockup.receiptLabel")}</span>
                          <span className="text-sm font-medium">{t("taxAdvisors.transparency.mockup.receipt")}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{t("taxAdvisors.transparency.mockup.accountLabel")}</span>
                          <span className="text-sm font-medium">{t("taxAdvisors.transparency.mockup.account")}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{t("taxAdvisors.transparency.mockup.clientLabel")}</span>
                          <span className="text-sm font-medium">Weber GmbH</span>
                        </div>
                      </div>

                      {/* Begründung */}
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{t("taxAdvisors.transparency.mockup.reasoningLabel")}</p>
                        <div className="rounded-lg bg-secondary/5 border border-secondary/15 px-4 py-3">
                          <p className="text-sm text-foreground leading-relaxed">
                            <Trans
                              i18nKey="taxAdvisors.transparency.mockup.reasoning"
                              components={{ highlight: <span className="text-secondary font-medium" /> }}
                            />
                          </p>
                        </div>
                      </div>

                      {/* Konfidenz */}
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{t("taxAdvisors.transparency.mockup.confidenceLabel")}</p>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-green-500 rounded-full"
                              initial={{ width: "0%" }}
                              whileInView={{ width: "94%" }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-green-600 tabular-nums">94%</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1.5">
                          {t("taxAdvisors.transparency.mockup.confidenceRule")}
                        </p>
                      </div>

                      {/* Audit Trail */}
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{t("taxAdvisors.transparency.mockup.auditLabel")}</p>
                        <div className="space-y-2">
                          {list<{ time: string; event: string; actor: string }>("taxAdvisors.transparency.mockup.audit").map((entry, idx) => (
                            <div key={idx} className="flex items-start gap-3 text-xs">
                              <span className="text-muted-foreground tabular-nums whitespace-nowrap mt-0.5">{entry.time}</span>
                              <div className="flex-1">
                                <span className="text-foreground">{entry.event}</span>
                                <span className="text-muted-foreground ml-1.5">· {entry.actor}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section bg-primary text-primary-foreground">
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

        <FoundersSection />

        <section className="section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("taxAdvisors.comparison.title")}</h2>
            </motion.div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 text-sm text-muted-foreground">{t("taxAdvisors.comparison.headers.feature")}</th>
                    <th className="p-4 text-sm text-muted-foreground">{t("taxAdvisors.comparison.headers.classic")}</th>
                    <th className="p-4 text-sm text-secondary font-semibold">{t("taxAdvisors.comparison.headers.finrobotics")}</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows
                    .map((row, i) => ({
                      feature: comparisonFeatures[i],
                      classic: comparisonCell(row.classic),
                      finrobotics: comparisonCell(row.finrobotics),
                    }))
                    .map((row) => (
                    <tr key={row.feature} className="border-b last:border-b-0">
                      <td className="p-4 text-sm font-medium">{row.feature}</td>
                      <td className="p-4 text-center text-sm text-muted-foreground">
                        {typeof row.classic === "boolean" ? (
                          row.classic ? (
                            <Check className="h-4 w-4 mx-auto text-green-600" />
                          ) : (
                            <X className="h-4 w-4 mx-auto text-red-500" />
                          )
                        ) : (
                          row.classic
                        )}
                      </td>
                      <td className="p-4 text-center text-sm font-medium text-foreground">
                        {typeof row.finrobotics === "boolean" ? (
                          row.finrobotics ? (
                            <Check className="h-4 w-4 mx-auto text-green-600" />
                          ) : (
                            <X className="h-4 w-4 mx-auto text-red-500" />
                          )
                        ) : (
                          row.finrobotics
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <BusinessSection />

        <section className="section bg-slate-900 text-white">
          <div className="container text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">{t("taxAdvisors.cta.title")}</h2>
              <p className="text-white/75 mb-8 text-lg">
                {t("taxAdvisors.cta.text")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground" asChild>
                  <a href={CONTACT.bookingUrl} target="_blank" rel="noopener noreferrer">
                    <CalendarCheck className="mr-2 h-4 w-4" />
                    {t("common.cta.book")}
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
                  <Link href="/kontakt">
                    {t("common.cta.contact")} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              {/* Closed Beta: was Pilotkunden bekommen */}
              <div className="mt-12 pt-10 border-t border-white/15 text-left">
                <span className="inline-block px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-full mb-6">
                  {t("home.beta.banner.badge")}
                </span>
                <div className="grid sm:grid-cols-3 gap-6">
                  {list<{ title: string; desc: string }>("home.beta.benefits").map((item, i) => (
                    <div key={i}>
                      <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-white/70">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
