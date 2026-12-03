import { Link } from "wouter";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { ParseKeys } from "i18next";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TEAM_MEMBERS, teamInitials } from "@/lib/team";

/** Short team row on the home page: photo and role, details on the about page. */
export default function TeamTeaser() {
  const { t } = useTranslation();
  const list = <T,>(key: ParseKeys<"translation", { returnObjects: true }>) => t(key as never, { returnObjects: true }) as unknown as T[];
  const members = TEAM_MEMBERS.map((member, i) => ({
    ...member,
    role: list<{ role: string }>("about.team.members")[i]?.role ?? "",
  }));

  return (
    <section id="team" className="section bg-background scroll-mt-16">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">{t("home.team.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Card className="h-full">
                <CardContent className="p-5 flex flex-col items-center text-center">
                  <Avatar className="w-20 h-20 mb-3 border border-border">
                    <AvatarImage src={member.image} alt={member.name} className="object-cover object-top" />
                    <AvatarFallback>{teamInitials(member.name)}</AvatarFallback>
                  </Avatar>
                  <p className="font-semibold text-foreground leading-snug">{member.name}</p>
                  {member.role && (
                    <p className="text-sm text-muted-foreground mt-1">{member.role}</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/ueber-uns"
            className="inline-flex items-center text-sm font-medium text-secondary hover:text-secondary/80 transition-colors"
          >
            {t("home.team.link")}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
