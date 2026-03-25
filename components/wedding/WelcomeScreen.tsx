"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

interface WelcomeScreenProps {
  onEnter: () => void;
}

const particleConfig = Array.from({ length: 16 }, (_, i) => {
  const xBase = (i * 61 + 137) % 1000;
  return {
    id: i,
    x: xBase,
    y: 1200,
    duration: 10 + ((i * 13) % 6),
    delay: (i * 0.4) % 6,
  };
});

export function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  const [guest, setGuest] = useState("Honored Guest");
  const [show, setShow] = useState(false);

  // ✅ SAFE window usage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [0, 1000], [5, -5]);
  const rotateY = useTransform(mouseX, [0, 1000], [-5, 5]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get("guest");
    if (name) setGuest(name);

    setTimeout(() => setShow(true), 300);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center pb-10 md:pb-16 bg-black overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* 🎬 BACKGROUND */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/royal_palace_minimal_dark.png')",
        }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1.05 }}
        transition={{
          duration: 2.4,
          ease: [0.25, 1, 0.5, 1],
        }}
      />

      {/* 🌫️ Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,black_90%)] opacity-70" />

      {/* ✨ Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particleConfig.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute w-[2px] h-[2px] bg-white/60 rounded-full"
            initial={{
              x: particle.x,
              y: particle.y,
            }}
            animate={{
              y: -100,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
            aria-hidden="true"
          />
        ))}
      </div>

      {/* 💎 CARD */}
      {show && (
        <motion.div
          style={{ rotateX, rotateY }}
          className="
            relative z-10
            w-[92%] max-w-md md:max-w-xl
            rounded-3xl
            bg-white/10 backdrop-blur-2xl
            border border-white/20
            shadow-[0_20px_80px_rgba(0,0,0,0.5)]
            px-6 py-10 md:px-10 md:py-12
            text-center
          "
          initial={{
            opacity: 0,
            y: 160,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 2.4,
            ease: [0.25, 1, 0.5, 1],
          }}
        >
          {/* ✨ Glass highlight */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-40" />

          {/* 🌟 Glow */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-white/10 blur-3xl rounded-full" />

          {/* 🌊 FLOATING EFFECT (this removes snap FEEL completely) */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Arabic */}
          <motion.h1
            className="text-2xl md:text-4xl lg:text-5xl text-white font-serif tracking-wide"
            initial={{ opacity: 0, letterSpacing: "0.4em" }}
            animate={{ opacity: 1, letterSpacing: "0.08em" }}
            transition={{ duration: 1.6, delay: 0.3 }}
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </motion.h1>

          {/* Divider */}
          <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent mx-auto my-6" />

          {/* Guest */}
          <motion.p
            className="text-white/80 text-sm md:text-base tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Dear{" "}
            <span className="text-white/90 font-semibold tracking-wider">
              {guest}
            </span>
          </motion.p>

          {/* Message */}
          <motion.p
            className="mt-4 text-white/70 text-sm md:text-base leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            With the blessings of Allah, we invite you to celebrate a union of
            love, faith, and forever.
          </motion.p>

          {/* Button */}
          <motion.button
            onClick={onEnter}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="
              relative mt-8 px-10 py-3 rounded-full
              text-xs md:text-sm tracking-[0.3em] uppercase
              text-white border border-white/30
              bg-white/10 backdrop-blur-md
              hover:bg-white/20 transition-all duration-300
              shadow-[0_10px_30px_rgba(0,0,0,0.5)]
              overflow-hidden
            "
          >
            <span className="relative z-10">Celebrate With Us</span>
            <span className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-500 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}
