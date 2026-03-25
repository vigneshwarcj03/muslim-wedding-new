"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import { containerVariants, itemVariants } from "@/lib/animations";

export function OurStory() {
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const storyPoints = [
    {
      year: "2020",
      title: "We Met",
      icon: "💫",
      image: "/images/Story1.png",
      description:
        "It all started with a chance encounter at a family gathering. A smile, a conversation, and the beginning of something special.",
    },
    {
      year: "2021",
      title: "We Fell in Love",
      icon: "❤️",
      image: "/images/Story2.png",
      description:
        "As days turned into months, we discovered our shared values, dreams, and the deep connection that would bind us together for life.",
    },
    {
      year: "2026",
      title: "He Asked",
      icon: "💍",
      image: "/images/Story3.png",
      description:
        "With family blessings and a heart full of hope, Ahmed asked Fatima to be his wife.",
    },
    {
      year: "Today",
      title: 'We Say "I Do"',
      icon: "🕊️",
      image: "/images/Story4.png",
      description:
        "Now we invite you to witness and celebrate this beautiful union.",
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-24 overflow-hidden">
      <motion.div
        className="max-w-4xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Section title */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] mb-4 tracking-wide">
            Our Story
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-wedding-gold to-transparent mx-auto" />
        </motion.div>

        {/* Story timeline */}
        {/* Story timeline */}
        <div ref={timelineRef} className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-[2px] bg-wedding-gold/20" />
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-gradient-to-b from-wedding-gold via-wedding-soft-gold to-transparent origin-top"
          />

          <div className="space-y-12 md:space-y-16">
            {storyPoints.map((point, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col gap-6 md:gap-12`}
                variants={itemVariants}
              >
                {/* Content */}
                <div
                  className={`md:w-1/2 px-4 md:px-8 mt-20 text-center ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <motion.div
                    variants={itemVariants}
                    className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 md:p-6 shadow-xl hover:shadow-wedding-gold/20 transition-all duration-300"
                  >
                    <div className="inline-block px-3 py-1 md:px-4 md:py-1 bg-wedding-gold text-wedding-maroon rounded-full text-xs md:text-sm font-semibold mb-3">
                      {point.year}
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-wedding-cream mb-3">
                      {point.title}
                    </h3>

                    <p className="text-sm md:text-base text-wedding-cream leading-relaxed max-w-md mx-auto md:mx-0">
                      {point.description}
                    </p>
                  </motion.div>
                </div>

                {/* Center Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <motion.div
                    className="relative w-10 h-10 md:w-12 md:h-12 bg-wedding-gold rounded-full flex items-center justify-center shadow-lg"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-wedding-gold"
                      animate={{
                        scale: [1, 1.8],
                        opacity: [0.6, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />

                    <span className="text-wedding-maroon font-bold text-xs md:text-sm relative z-10">
                      {index + 1}
                    </span>
                  </motion.div>
                </div>

                {/* Image Card (Opposite Side) */}
                <div className="md:w-1/2 mt-6 md:mt-0 px-4 md:px-8">
                  <motion.div
                    variants={itemVariants}
                    className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-3 md:p-4 shadow-xl hover:shadow-wedding-gold/20 transition-all duration-300"
                  >
                    <Image
                      src={point.image}
                      alt={point.title}
                      width={400}
                      height={300}
                      className="w-full h-48 md:h-64 object-cover rounded-lg transition-transform duration-500 hover:scale-105"
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Closing message */}
        <motion.div className="text-center mt-16" variants={itemVariants}>
          <p className="text-lg md:text-xl text-wedding-cream italic leading-relaxed max-w-2xl mx-auto">
            "We thank Allah for bringing us together and for blessing us with
            love, faith, and family. We are grateful for everyone who has been
            part of our journey."
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
