"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

export function FoodMenuMarquee() {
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

        {/* Center Food Image */}
        <div className="flex justify-center items-center w-full">
          <img
            src="/images/Food.png"
            alt="Wedding Feast"
            className="w-full max-w-5xl object-contain"
          />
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
