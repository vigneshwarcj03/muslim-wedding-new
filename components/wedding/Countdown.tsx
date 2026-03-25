"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { EVENTS } from "@/lib/constants";
import { itemVariants, containerVariants } from "@/lib/animations";
import { useTranslation } from "@/hooks/use-translation";

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function Countdown() {
  const { t } = useTranslation();
  const [time, setTime] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [mounted, setMounted] = useState(false);

  // Get the Nikah event date
  const eventDate = EVENTS.find((e) => e.id === "nikah")?.date || new Date();

  useEffect(() => {
    setMounted(true);

    const calculateTime = () => {
      const now = new Date().getTime();
      const targetDate = eventDate.getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTime({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);

    return () => clearInterval(timer);
  }, [eventDate]);

  if (!mounted) return null;

  const countdownItems = [
    { label: t("countdown.days"), value: time.days },
    { label: t("countdown.hours"), value: time.hours },
    { label: t("countdown.minutes"), value: time.minutes },
    { label: t("countdown.seconds"), value: time.seconds },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-24 overflow-hidden">
      <motion.div
        className="max-w-5xl w-full relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Title */}
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] mb-4 tracking-wide">
            {t("countdown.title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-wedding-gold mb-15 to-transparent mx-auto" />
        </motion.div>

        {/* Countdown boxes */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-8 md:mb-12"
          variants={containerVariants}
        >
          {countdownItems.map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              variants={itemVariants}
              whileInView="visible"
              initial="hidden"
              viewport={{ once: true }}
            >
              {/* Number box */}
              <motion.div
                className="w-full rounded-xl p-4 md:p-6 lg:p-8
             bg-white/10 backdrop-blur-md
             border border-wedding-gold/30
             shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center
             drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]"
                  key={item.value}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100 }}
                >
                  {String(item.value).padStart(2, "0")}
                </motion.div>
              </motion.div>

              {/* Label */}
              <p className="mt-2 md:mt-3 text-sm md:text-base lg:text-lg font-semibold text-wedding-cream text-center">
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative element */}
        <motion.div className="text-center" variants={itemVariants}>
          <div className="flex items-center justify-center gap-3 text-wedding-gold text-lg md:text-xl">
            <span>✦</span>
            <span>❁</span>
            <span>✦</span>
          </div>
          <p className="text-base md:text-lg text-wedding-cream italic mt-2">
            {t("countdown.quran_quote")}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
