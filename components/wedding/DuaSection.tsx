"use client";

import { motion } from "framer-motion";
import { DUA_CONTENT } from "@/lib/constants";
import {
  containerVariants,
  itemVariants,
  floatingVariants,
} from "@/lib/animations";
import { Hand, Heart } from "lucide-react";

export function DuaSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-24 overflow-hidden">
      <motion.div
        className="max-w-3xl w-full relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Soft glow background */}
        <div className="absolute inset-0 -z-10 flex justify-center">
          <div className="w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-3xl" />
        </div>

        {/* Top Icon */}
        <motion.div
          className="text-center mb-8"
          variants={floatingVariants}
          initial="initial"
          animate="animate"
        >
          <Hand className="w-16 h-16 text-white mx-auto" />
        </motion.div>

        {/* Title */}
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] mb-4 tracking-wide">
            {DUA_CONTENT.title}
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white to-transparent mx-auto" />
        </motion.div>

        <div className="space-y-6 md:space-y-8">
          {/* English Dua */}
          <motion.div
            className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-white/10 shadow-[0_0_30px_rgba(255,215,0,0.08)]"
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <p className="text-lg md:text-xl lg:text-2xl text-white/80 leading-relaxed text-center font-serif italic">
              {DUA_CONTENT.text}
            </p>
          </motion.div>

          {/* Arabic Dua */}
          <motion.div
            className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-white/10 shadow-[0_0_30px_rgba(255,215,0,0.08)]"
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <p className="text-2xl md:text-3xl lg:text-4xl text-yellow-400 leading-loose tracking-wide text-center font-serif">
              {DUA_CONTENT.arabicText}
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div
            className="flex justify-center gap-4 text-xl md:text-2xl text-wedding-gold"
            variants={itemVariants}
          >
            <span>✿</span>
            <Heart className="w-5 h-5 md:w-6 md:h-6" />
            <span>✿</span>
          </motion.div>

          {/* Blessings */}
          <motion.div
            className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-white/10 shadow-[0_0_30px_rgba(255,215,0,0.08)] space-y-3 md:space-y-4"
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <h3 className="text-lg md:text-xl font-semibold text-yellow-400 mb-4 text-center tracking-wide">
              Our Prayer for You
            </h3>

            <div className="space-y-2 md:space-y-3 text-base md:text-lg text-white/70 text-center">
              <p className="italic">
                May Allah bless your presence with us on this joyous occasion
              </p>
              <p className="italic">
                May He grant you good health, happiness, and prosperity
              </p>
              <p className="italic">
                And may you always be surrounded by love and compassion
              </p>
            </div>
          </motion.div>

          {/* Closing */}
          <motion.p
            className="text-center text-base md:text-lg text-white/80 leading-relaxed"
            variants={itemVariants}
          >
            <span className="text-yellow-400 font-semibold">
              Jazakallah Khair
            </span>{" "}
            (Thank you) for being part of our special day. Together, we
            celebrate the blessings of family, faith, and love.
          </motion.p>
        </div>

        {/* Floating decor */}
        <motion.div
          className="absolute bottom-20 left-10 text-4xl opacity-30"
          variants={floatingVariants}
          initial="initial"
          animate="animate"
        >
          ✿
        </motion.div>

        <motion.div
          className="absolute top-32 right-10 text-4xl opacity-30"
          variants={floatingVariants}
          initial="initial"
          animate="animate"
        >
          ✿
        </motion.div>
      </motion.div>
    </section>
  );
}
