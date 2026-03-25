"use client";

import { motion } from "framer-motion";
import {
  itemVariants,
  containerVariants,
  softTextVariants,
} from "@/lib/animations";

export function QuranVerse() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-24 overflow-hidden">
      <motion.div
        className="relative max-w-2xl w-full"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Framed verse container */}
        <motion.div
          className="relative rounded-2xl p-8 md:p-12 lg:p-16 backdrop-blur-3xl bg-white/5 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
          variants={itemVariants}
        >
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 text-2xl md:text-3xl text-wedding-gold p-3 md:p-4">
            ✦
          </div>
          <div className="absolute top-0 right-0 text-2xl md:text-3xl text-wedding-gold p-3 md:p-4">
            ✦
          </div>
          <div className="absolute bottom-0 left-0 text-2xl md:text-3xl text-wedding-gold p-3 md:p-4">
            ✦
          </div>
          <div className="absolute bottom-0 right-0 text-2xl md:text-3xl text-wedding-gold p-3 md:p-4">
            ✦
          </div>

          {/* Arabic verse */}
          <motion.p
            className="text-2xl md:text-3xl lg:text-4xl font-arabic text-wedding-gold text-center leading-relaxed mb-4 md:mb-6 
             bg-clip-text text-transparent 
             bg-gradient-to-r from-wedding-gold via-wedding-soft-gold to-wedding-gold/80
             drop-shadow-md"
            variants={softTextVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزوَاجًا
            لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً
          </motion.p>

          {/* English translation */}
          <motion.p
            className="text-sm md:text-base lg:text-lg font-english text-wedding-cream text-center italic mb-4 md:mb-6 leading-relaxed"
            variants={itemVariants}
          >
            "And among His signs is that He created for you mates from among
            yourselves, that you may dwell in tranquility with them, and He has
            put love and mercy between your hearts. Verily in that are signs for
            those who reflect."
          </motion.p>

          {/* Reference */}
          <motion.p
            className="text-xs md:text-sm lg:text-base text-wedding-soft-gold text-center"
            variants={itemVariants}
          >
            Quran 30:21 (Ar-Rum)
          </motion.p>
        </motion.div>

        {/* Decorative element below */}
        <motion.div
          className="relative text-center mt-8 md:mt-12 space-y-2"
          variants={itemVariants}
        >
          <div className="flex justify-center gap-4 text-2xl md:text-3xl text-wedding-gold">
            <span>✿</span>
            <span>❋</span>
            <span>✿</span>
          </div>
          <p className="text-wedding-cream text-base md:text-lg font-semibold">
            A blessed union
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
