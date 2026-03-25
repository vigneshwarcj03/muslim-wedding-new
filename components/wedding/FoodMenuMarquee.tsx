"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

const foodItems = [
  { id: 1, label: "Biryani", src: "/images/food1.jfif" },
  { id: 2, label: "Raita", src: "/images/food2.jfif" },
  { id: 3, label: "Kathirika gravy", src: "/images/food3.jfif" },
  { id: 4, label: "Gulabjam", src: "/images/food4.jfif" },
  { id: 5, label: "Breadhalwa", src: "/images/food5.jfif" },
  { id: 6, label: "Pulao", src: "/images/food6.jfif" },
  { id: 7, label: "Curries", src: "/images/food7.jfif" },
  { id: 8, label: "Rasamalai", src: "/images/food8.jfif" },
  { id: 9, label: "Rosemilk", src: "/images/food9.jfif" },
  { id: 10, label: "BadamMilk", src: "/images/food10.jfif" },
  { id: 11, label: "Pani Poori", src: "/images/food11.jfif" },
  { id: 12, label: "Popcorn", src: "/images/food12.jfif" },
  { id: 13, label: "Coffee", src: "/images/food13.jfif" },
];

const duplicated = [...foodItems, ...foodItems];

export function FoodMenuMarquee() {
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-4 py-24 overflow-hidden bg-transparent w-full">
      <div className="relative w-full z-10">
        {/* Title */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.35em] text-wedding-gold/80 uppercase mb-3">
            ✦ Wedding Feast ✦
          </p>

          <h2 className="text-5xl font-bold text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.35)]">
            Celebration Menu
          </h2>

          <div className="w-28 h-[2px] bg-gradient-to-r from-transparent via-wedding-gold to-transparent mx-auto my-6" />

          <p className="text-wedding-cream/90 text-lg">
            Food, family, and blessings.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative overflow-hidden w-screen"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            className="flex gap-8"
            ref={scrollRef}
            style={{
              animation: "scrollMarquee 40s linear infinite",
              animationPlayState: isPaused ? "paused" : "running",
              width: "max-content",
            }}
          >
            {duplicated.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="relative flex-shrink-0 w-60 rounded-lg overflow-hidden"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-52 w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom text */}
        <div className="mt-12 text-center text-wedding-cream/80 italic">
          ✧ Crafted with love, served with blessings ✧
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
