import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

/** Founders' short introduction and quote (full team on the About page). */
export default function FoundersSection() {
  const { t } = useTranslation();
  return (
        <section className="section bg-white">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">{t("home.founders.title")}</h2>
            </motion.div>

            <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-stretch">
              {/* Linke Spalte: Text, Icons, Pull-Quote */}
              <div className="w-full lg:w-[55%] flex flex-col justify-center">
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className="text-muted-foreground leading-relaxed text-base mb-8"
                >
                  {t("home.founders.text")}
                </motion.p>


                {/* Pull-Quote */}
                <motion.blockquote
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
                  className="relative pl-6 border-l-4 border-secondary"
                >
                  <p className="text-lg md:text-xl font-medium italic text-foreground/90 leading-relaxed">
                    {t("home.founders.quote")}
                  </p>
                </motion.blockquote>
              </div>

              {/* Rechte Spalte: Foto */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="w-full lg:w-[45%] order-first lg:order-last"
              >
                <img
                  src="/images/paul-pronobis.webp"
                  alt={t("home.founders.imageAlt")}
                  className="rounded-xl lg:rounded-l-xl lg:rounded-r-none shadow-lg w-full h-64 md:h-80 lg:h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>
  );
}
