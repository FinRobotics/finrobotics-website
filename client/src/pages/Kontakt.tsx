import { CONTACT } from "@/lib/contact";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useTranslation, Trans } from "react-i18next";
import type { ParseKeys } from "i18next";
import {
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";

export default function Kontakt() {
  const { t } = useTranslation();
  const list = <T,>(key: ParseKeys<"translation", { returnObjects: true }>) => t(key as never, { returnObjects: true }) as unknown as T[];
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Formulardaten sammeln
    const formData = new FormData(e.currentTarget);
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const company = formData.get("company") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    // mailto-Fallback: E-Mail-Client öffnen mit vorausgefüllten Daten
    const mailtoSubject = encodeURIComponent(subject || t("contact.mail.defaultSubject"));
    const mailtoBody = encodeURIComponent(
      `${t("contact.mail.name")}: ${firstName} ${lastName}\n` +
      `${t("contact.mail.email")}: ${email}\n` +
      (company ? `${t("contact.mail.company")}: ${company}\n` : "") +
      `\n${message}`
    );
    
    window.location.href = `mailto:${CONTACT.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    // Kurz warten, dann Erfolgsmeldung zeigen
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success(t("contact.toast"));
  };

  const contactInfoMeta = [
    { icon: Mail, href: `mailto:${CONTACT.email}` },
    { icon: MapPin, href: null },
    { icon: Clock, href: null },
  ];
  const contactInfo = list<{ title: string; value: string }>("contact.info.items").map((item, i) => ({
    ...contactInfoMeta[i],
    ...item,
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="section bg-gradient-to-b from-background to-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
                {t("contact.hero.title")}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t("contact.hero.subtitle")}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="section pt-0">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <CardContent className="p-6">
                    {isSubmitted ? (
                      <div className="text-center py-12">
                        <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">{t("contact.success.title")}</h3>
                        <p className="text-muted-foreground mb-6">
                          <Trans
                            i18nKey="contact.success.text"
                            components={{
                              link: <a href={`mailto:${CONTACT.email}`} className="text-secondary hover:underline" />,
                            }}
                          />
                        </p>
                        <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                          {t("contact.success.again")}
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="firstName">{t("contact.form.firstName")}</Label>
                            <Input id="firstName" name="firstName" placeholder={t("contact.form.firstNamePlaceholder")} required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName">{t("contact.form.lastName")}</Label>
                            <Input id="lastName" name="lastName" placeholder={t("contact.form.lastNamePlaceholder")} required />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="email">{t("contact.form.email")}</Label>
                          <Input id="email" name="email" type="email" placeholder={t("contact.form.emailPlaceholder")} required />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="company">{t("contact.form.company")}</Label>
                          <Input id="company" name="company" placeholder={t("contact.form.companyPlaceholder")} />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="subject">{t("contact.form.subject")}</Label>
                          <Input id="subject" name="subject" placeholder={t("contact.form.subjectPlaceholder")} required />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="message">{t("contact.form.message")}</Label>
                          <Textarea
                            id="message"
                            name="message"
                            placeholder={t("contact.form.messagePlaceholder")}
                            rows={5}
                            required
                          />
                        </div>
                        
                        <Button
                          type="submit"
                          className="w-full bg-primary hover:bg-primary/90"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            t("contact.form.sending")
                          ) : (
                            <>
                              {t("contact.form.submit")}
                              <Send className="ml-2 h-4 w-4" />
                            </>
                          )}
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
              
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-semibold mb-4">{t("contact.info.title")}</h2>
                  <p className="text-muted-foreground mb-6">
                    {t("contact.info.text")}
                  </p>
                </div>
                
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <Card key={index}>
                      <CardContent className="p-4 flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                          <info.icon className="h-5 w-5 text-secondary" />
                        </div>
                        <div>
                          <h3 className="font-medium">{info.title}</h3>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-muted-foreground hover:text-secondary transition-colors"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-muted-foreground">{info.value}</p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-secondary/5 border-secondary/20">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">{t("contact.demo.title")}</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {t("contact.demo.text")}
                    </p>
                    <Button variant="outline" className="w-full" asChild>
                      <a href={CONTACT.bookingUrl} target="_blank" rel="noopener noreferrer">
                        {t("common.cta.book")}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
