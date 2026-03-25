"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import Particles from "@tsparticles/react";

import { containerVariants, itemVariants } from "@/lib/animations";
import { Heart, CheckCircle2 } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

interface MessageData {
  name: string;
  comment: string;
  emoji: string;
}

const emojiReactions = ["😍", "❤️", "👍"];

export function RSVPForm() {
  const { t } = useTranslation();

  const [formData, setFormData] = useState<MessageData>({
    name: "",
    comment: "",
    emoji: "❤️",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🎊 CONFETTI FUNCTION (unchanged)
  const fireConfetti = () => {
    const duration = 2 * 1000;
    const end = Date.now() + duration;

    const colors = ["#D4AF37", "#ffffff", "#ff69b4"];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
        colors,
      });

      confetti({
        particleCount: 4,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    setLoading(true);

    await new Promise((r) => setTimeout(r, 1000));

    const existingRSVPs = JSON.parse(
      localStorage.getItem("weddingRSVPs") || "[]",
    );

    existingRSVPs.push({
      ...formData,
      timestamp: new Date().toISOString(),
    });

    localStorage.setItem("weddingRSVPs", JSON.stringify(existingRSVPs));

    setSubmitted(true);
    setLoading(false);

    fireConfetti();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-24 overflow-hidden">
      {/* 🎆 FIREWORKS BACKGROUND */}
      {submitted && (
        <Particles
          className="absolute inset-0 z-0"
          options={{
            particles: {
              number: { value: 0 },
              color: { value: "#FFD700" },
              size: { value: 3 },
              move: {
                enable: true,
                speed: 6,
                outModes: "destroy",
              },
            },
            emitters: {
              direction: "top",
              rate: { delay: 0.2, quantity: 5 },
              position: { x: 50, y: 100 },
            },
          }}
        />
      )}

      <motion.div
        className="max-w-2xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* TITLE */}
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.9)] mb-4 tracking-wide">
            {t("rsvp.title")}
          </h2>

          <p className="text-lg text-white">
            Drop your wishes, reactions, or a sweet message 💌
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-wedding-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {!submitted ? (
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8 lg:p-10 border border-white/10 space-y-6 hover:shadow-[0_0_40px_rgba(212,175,55,0.25)] transition-all"
            variants={itemVariants}
          >
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                {t("Name")} *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder={t("Enter your Name")}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-wedding-gold text-white placeholder:text-white/40"
              />
            </div>

            {/* Emoji */}
            <div>
              <label className="block text-sm font-semibold text-white mb-3">
                {t("rsvp.emoji")}
              </label>

              <div className="flex gap-3 justify-center">
                {emojiReactions.map((emoji) => (
                  <motion.button
                    key={emoji}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        emoji,
                      }))
                    }
                    className={`text-3xl p-3 rounded-lg ${
                      formData.emoji === emoji
                        ? "bg-white/10 text-black scale-110"
                        : ""
                    }`}
                    whileHover={{ scale: 1.2 }}
                  >
                    {emoji}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Your Message
              </label>

              <textarea
                name="comment"
                rows={3}
                value={formData.comment}
                onChange={handleChange}
                placeholder={t("rsvp.comment_placeholder")}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white"
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-br from-[#3D0A2F] via-[#5A0F2C] to-[#1A0A0F] text-white font-semibold rounded-xl"
              whileHover={{ scale: 1.05 }}
            >
              {loading ? t("rsvp.sending") : t("rsvp.send_message")}
            </motion.button>
          </motion.form>
        ) : (
          <motion.div
            className="bg-white/5 backdrop-blur-xl rounded-2xl p-10 text-center border border-white/10 space-y-6"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <CheckCircle2 className="w-20 h-20 text-green-300 mx-auto animate-pulse" />

            {/* 💌 PERSONALIZED MESSAGE */}
            <h3 className="text-3xl font-bold text-white">
              Thank you, {formData.name}
            </h3>

            <p className="text-white/70">{t("rsvp.message_sent")}</p>

            {/* 📸 COUPLE IMAGE FADE-IN */}
            <motion.img
              src="/images/fam3.jfif"
              alt="couple"
              className="w-40 h-40 object-cover rounded-full mx-auto border-4 border-white/20 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            />

            <p className="text-white font-medium">
              🎉 Your wishes made our day brighter!
            </p>
          </motion.div>
        )}

        <motion.div className="text-center mt-12">
          <Heart className="w-6 h-6 text-wedding-gold mx-auto" />
        </motion.div>
      </motion.div>
    </section>
  );
}
