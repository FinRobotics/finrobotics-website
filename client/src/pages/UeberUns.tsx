import { CONTACT } from "@/lib/contact";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Trans, useTranslation } from "react-i18next";
import type { ParseKeys } from "i18next";
import {
  ArrowRight,
  CalendarCheck,
  GraduationCap,
  Linkedin,
  MapPin,
  Server,
  Sparkles,
  Microscope,
  Shield,
  Zap,
} from "lucide-react";

// Texte (Rollen, Beschreibungen) kommen aus den Übersetzungsdateien, Reihenfolge per Index.
const team: { name: string; image: string; linkedin?: string }[] = [
  {
    name: "Prof. Dr. Paul Pronobis",
    linkedin: "https://it.linkedin.com/in/paul-pronobis",
    image: "/images/paul-headshot.png",
  },
  {
    name: "Tobias Lämmle",
    linkedin: "https://de.linkedin.com/in/tobias-laemmle",
    image: "/images/tobi-headshot.png",
  },
  {
    name: "Valentin Luther",
    image: "/images/valentin-headshot.webp",
  },
  {
    name: "Lorenzo Chiarion Casoni",
    image: "/images/lorenzo-headshot.webp",
  },
];

const differentiatorIcons = [Microscope, Shield, Zap];

export default function UeberUns() {
  const { t } = useTranslation();
  // Arrays (Team, Prinzipien, Meilensteine) aus den Übersetzungsdateien.
  const list = <T,>(key: ParseKeys<"translation", { returnObjects: true }>) => t(key as never, { returnObjects: true }) as unknown as T[];
  const hl = <span className="text-foreground font-medium" />;

  const teamMembers = team.map((member, i) => ({
    ...member,
    ...list<{ role: string; description: string }>("about.team.members")[i],
  }));
  const differentiators = list<{ title: string; description: string }>("about.differentiators.items").map((item, i) => ({
    ...item,
    icon: differentiatorIcons[i],
  }));
  const milestones = list<{ year: string; title: string; event: string }>("about.timeline.milestones");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero with NOI Techpark Image */}
        <section className="relative overflow-hidden">
          <div className="relative h-[60vh] min-h-[400px] md:min-h-[500px]">
            <img
              src="/images/noi-techpark-building.jpg"
              alt={t("about.hero.imageAlt")}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: "center 20%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            <div className="relative h-full container flex flex-col justify-end pb-12 md:pb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl"
              >
                <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-medium mb-5">
                  <MapPin className="h-4 w-4" />
                  {t("about.hero.badge")}
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-4">
                  {t("about.hero.title")}
                </h1>
                <p className="text-lg md:text-xl text-white/80 max-w-2xl">
                  {t("about.hero.subtitle")}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Wo wir herkommen */}
        <section className="section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("about.origin.title")}</h2>
              <p className="section-subtitle mx-auto">
                {t("about.origin.subtitle")}
              </p>
            </motion.div>

            {/* Row 1: Text left, Image right */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-muted-foreground mb-5">
                  <Trans i18nKey="about.origin.research" components={{ hl }} />
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src="/images/noi-techpark-campus.jpg"
                  alt={t("about.origin.campusAlt")}
                  className="w-full rounded-xl shadow-lg"
                />
              </motion.div>
            </div>

            {/* Row 2: Image left, Text right */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src="/images/noi-techpark-plaza.jpg"
                  alt={t("about.origin.plazaAlt")}
                  className="w-full rounded-xl shadow-lg"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-muted-foreground mb-5">
                  <Trans i18nKey="about.origin.location" components={{ hl }} />
                </p>
                <p className="text-muted-foreground">
                  {t("about.origin.funding")}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="section bg-muted/30">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="section-title text-center">{t("about.mission.title")}</h2>
                <p className="text-muted-foreground mb-6 text-lg text-center">
                  {t("about.mission.p1")}
                </p>
                <p className="text-muted-foreground mb-6 text-lg text-center">
                  {t("about.mission.p2")}
                </p>
                <p className="text-foreground font-medium text-lg text-center">
                  {t("about.mission.goal")}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Was uns unterscheidet */}
        <section className="section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("about.differentiators.title")}</h2>
              <p className="section-subtitle mx-auto">
                {t("about.differentiators.subtitle")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {differentiators.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full text-center">
                    <CardContent className="p-6">
                      <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                        <item.icon className="h-7 w-7 text-secondary" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section bg-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("about.team.title")}</h2>
              <p className="section-subtitle mx-auto">
                {t("about.team.subtitle")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border border-border"
                      />
                      <h3 className="text-xl font-semibold text-center mb-1">
                        {member.name}
                      </h3>
                      {member.role && (
                        <p className="text-secondary text-sm text-center mb-4">
                          {member.role}
                        </p>
                      )}
                      {member.description && (
                        <p className="text-muted-foreground text-sm text-center mb-4">
                          {member.description}
                        </p>
                      )}
                      {member.linkedin && (
                        <div className="flex justify-center gap-2">
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t("about.team.linkedinLabel", { name: member.name })}
                            className="p-2 rounded-md bg-muted hover:bg-muted/80 transition-colors"
                          >
                            <Linkedin className="h-4 w-4 text-muted-foreground" />
                          </a>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("about.timeline.title")}</h2>
            </motion.div>

            <div className="max-w-2xl mx-auto">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 mb-6 last:mb-0"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-secondary mt-1.5" />
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-secondary tabular-nums">
                        {milestone.year}
                      </span>
                      <span className="text-sm font-semibold text-foreground">
                        {milestone.title}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{milestone.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-slate-900 text-white">
          <div className="container text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                {t("about.cta.title")}
              </h2>
              <p className="text-white/75 mb-8 text-lg">
                {t("about.cta.text")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  asChild
                >
                  <a href={CONTACT.bookingUrl} target="_blank" rel="noopener noreferrer">
                    <CalendarCheck className="mr-2 h-4 w-4" />
                    {t("common.cta.book")}
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                  asChild
                >
                  <Link href="/kontakt">
                    {t("common.cta.contact")}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
