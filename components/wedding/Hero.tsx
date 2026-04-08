"use client";

import { motion } from "framer-motion";
import {
  containerVariants,
  itemVariants,
  slideInLeftVariants,
  slideInRightVariants,
  lanternSwing,
} from "@/lib/animations";
import { useTranslation } from "@/hooks/use-translation";

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-12 md:pb-14 overflow-hidden overflow-x-hidden">
      {/* ---------------- HANGING LANTERNS ---------------- */}
      <motion.img
        src="/images/lamp1.png"
        alt="Lantern"
        className="absolute top-0 left-[0.5%] w-[32vw] min-w-[100px] sm:w-[14vw] md:w-[10vw] lg:w-[8vw] z-10 pointer-events-none"
        style={{ transformOrigin: "top center" }}
        variants={lanternSwing}
        animate="animate"
      />

      <img
        src="/images/center_lamp.png"
        alt="Lantern"
        className="absolute top-6 sm:top-8 md:top-10 left-1/2 -translate-x-1/2 w-[14vw] min-w-[50px] sm:w-[10vw] md:w-[7vw] lg:w-[5vw] z-10 pointer-events-none"
      />

      <motion.img
        src="/images/lamp1.png"
        alt="Lantern"
        className="absolute top-0 right-[10%] w-[32vw] min-w-[100px] sm:w-[14vw] md:w-[10vw] lg:w-[8vw] z-10 pointer-events-none"
        style={{ transformOrigin: "top center" }}
        variants={lanternSwing}
        animate="animate"
        transition={{ delay: 1 }}
      />

      {/* ---------------- HERO CONTENT ---------------- */}
      <motion.div
        className="max-w-4xl text-center space-y-8 sm:space-y-10 relative z-10 px-2 sm:px-0"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Save the date */}
        <motion.p
          variants={itemVariants}
          className="mt-10 sm:mt-12 md:mt-14 tracking-[0.3em] text-[10px] sm:text-xs md:text-sm uppercase text-wedding-soft-gold"
        >
          Save The Date : 15<sup className="text-[8px] sm:text-[10px]">th</sup>{" "}
          June 2026
        </motion.p>

        {/* Decorative line */}
        <motion.div
          variants={itemVariants}
          className="w-32 sm:w-40 h-[2px] mx-auto bg-gradient-to-r from-transparent via-wedding-gold to-transparent"
        />

        {/* Couple names */}
        <motion.div className="flex flex-col items-center justify-center gap-2 sm:gap-6 sm:flex-row">
          <motion.h1
            variants={slideInLeftVariants}
            className="text-[clamp(2.2rem,7vw,4.5rem)] leading-tight niconne-shimmer"
          >
            Ahmed
          </motion.h1>

          <motion.img
            src="/images/couple_logo.png"
            alt="Couple Logo"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
            className="w-56 sm:w-40 md:w-44 lg:w-64 my-2 sm:my-0"
          />

          <motion.h1
            variants={slideInRightVariants}
            className="text-[clamp(2.2rem,7vw,4.5rem)] leading-tight niconne-shimmer"
          >
            Fatima
          </motion.h1>
        </motion.div>

        {/* Floral decoration */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-6 sm:gap-8 text-2xl sm:text-3xl text-wedding-gold"
        >
          <span>✿</span>
          <span>❁</span>
          <span>✿</span>
        </motion.div>

        {/* Invitation text */}
        <motion.p
          variants={itemVariants}
          className="text-[clamp(1.1rem,2.5vw,1.5rem)] text-wedding-cream font-light"
        >
          {t("hero.families")}
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-[clamp(1rem,2.2vw,1.25rem)] text-wedding-soft-gold max-w-2xl mx-auto leading-relaxed"
        >
          {t("hero.invite")}
        </motion.p>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-3 sm:gap-4"
        >
          <span className="w-10 sm:w-16 h-[2px] bg-wedding-gold"></span>
          <span className="text-wedding-gold text-lg sm:text-xl">☪</span>
          <span className="w-10 sm:w-16 h-[2px] bg-wedding-gold"></span>
        </motion.div>

        {/* Quran verse */}
        <motion.p
          variants={itemVariants}
          className="text-[clamp(0.85rem,2vw,1rem)] text-wedding-cream italic max-w-3xl mx-auto leading-relaxed"
        >
          "{t("hero.quran")}" <br />
          <span className="text-wedding-gold text-sm">
            {t("hero.quran_ref")}
          </span>
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="pt-2 sm:pt-2 flex flex-col items-center text-wedding-soft-gold"
        >
          <span className="text-[10px] sm:text-xs tracking-widest uppercase">
            {t("hero.scroll")}
          </span>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-xl sm:text-2xl text-wedding-gold"
          >
            ↓
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Shimmer Effect */}
      <style jsx>{`
        .niconne-shimmer {
          background: linear-gradient(
            90deg,
            #c9a227 0%,
            #fff4b0 30%,
            #d4af37 50%,
            #fff4b0 70%,
            #c9a227 100%
          );
          background-size: 200% auto;
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        @keyframes shimmer {
          to {
            background-position: 200% center;
          }
        }
      `}</style>
    </section>
  );
}
