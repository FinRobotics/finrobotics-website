import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LegalTranslationNotice from "@/components/LegalTranslationNotice";
import { motion } from "framer-motion";
import type { ComponentType } from "react";
import { useTranslation } from "react-i18next";
import DatenschutzDe from "./legal/datenschutz/De";
import DatenschutzEn from "./legal/datenschutz/En";
import DatenschutzIt from "./legal/datenschutz/It";

const CONTENT: Record<string, ComponentType> = { de: DatenschutzDe, en: DatenschutzEn, it: DatenschutzIt };
const TITLES: Record<string, string> = {
  de: "Datenschutzerklärung",
  en: "Privacy policy",
  it: "Informativa sulla privacy",
};

export default function Datenschutz() {
  const { i18n } = useTranslation();
  const Content = CONTENT[i18n.language] ?? DatenschutzDe;
  const title = TITLES[i18n.language] ?? TITLES.de;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="section">
          <div className="container max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl font-semibold tracking-tight mb-8">{title}</h1>

              <LegalTranslationNotice germanPath="/datenschutz" />

              <Content />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
