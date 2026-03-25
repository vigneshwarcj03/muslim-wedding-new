"use client";

import { motion } from "framer-motion";
import { EVENTS } from "@/lib/constants";
import { containerVariants, itemVariants } from "@/lib/animations";

// Map event names to images
const imageMap = {
  Mehndi: "/images/Mehndi.png",
  Nikah: "/images/Nikah.png",
  "Walima Reception": "/images/Walima Reception.png",
};

export function EventsTimeline() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-24 overflow-hidden">
      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Section title */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] mb-4 tracking-wide">
            Wedding Events
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-wedding-gold to-transparent mx-auto" />
        </motion.div>

        {/* Soft center glow */}
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <div className="w-[700px] h-[400px] bg-wedding-gold/10 blur-3xl rounded-full"></div>
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-12 relative">
          {EVENTS.map((event, index) => (
            <motion.div
              key={event.id}
              className="relative"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* Timeline dot (not for first event) */}
              {index !== 0 && (
                <div className="hidden lg:flex absolute top-20 -left-4 items-center justify-center">
                  <div className="w-4 h-4 bg-wedding-gold rounded-full shadow-lg"></div>
                </div>
              )}

              {/* Animated connector */}
              {index < EVENTS.length - 1 && (
                <div className="hidden lg:block absolute top-20 -right-8 w-16 h-[2px] overflow-hidden">
                  <motion.div
                    className="h-full w-full bg-gradient-to-r from-wedding-gold via-wedding-soft-gold to-wedding-gold"
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 1.2, delay: index * 0.4 }}
                    style={{ transformOrigin: "left" }}
                  />

                  <motion.div
                    className="absolute top-0 left-0 h-full w-8 bg-white/70 blur-sm"
                    animate={{ x: ["-40%", "140%"] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "linear",
                      delay: index * 0.5,
                    }}
                  />
                </div>
              )}

              {/* Event card */}
              <motion.div
                className="relative rounded-2xl p-6 md:p-8 
                backdrop-blur-5xl bg-white/5 
                border border-white/10 
                shadow-[0_8px_32px_rgba(0,0,0,0.25)] 
                transition-all"
                whileHover={{ y: -8, scale: 1.03 }}
              >
                {/* Image */}
                <div className="w-32 h-40 md:w-42 md:h-62 rounded-full overflow-hidden mb-4 md:mb-6 mx-auto shadow-xl border-4 border-white/70 ring-4 ring-white/20 bg-white/10">
                  <img
                    src={imageMap[event.name as keyof typeof imageMap]}
                    alt={event.name}
                    className="w-full h-full object-cover scale-110"
                  />
                </div>

                {/* Event name */}
                <h3 className="text-xl md:text-2xl font-bold text-white text-center mb-3 md:mb-4">
                  {event.name}
                </h3>

                {/* Event details */}
                <div className="space-y-2 md:space-y-3 text-center">
                  <div>
                    <p className="text-xs md:text-sm text-wedding-soft-gold font-semibold">
                      DATE
                    </p>
                    <p className="text-base md:text-lg text-white font-semibold">
                      {event.date.toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs md:text-sm text-wedding-soft-gold font-semibold">
                      TIME
                    </p>
                    <p className="text-base md:text-lg text-white font-semibold">
                      {event.time}
                    </p>
                  </div>

                  <div className="pt-3 md:pt-4 border-t-2 border-wedding-gold">
                    <p className="text-xs md:text-sm text-wedding-soft-gold font-semibold">
                      VENUE
                    </p>

                    <p className="text-xs md:text-sm text-white font-medium">
                      {event.venue}
                    </p>

                    <p className="text-xs text-white/80 mt-1">
                      {event.address}
                    </p>
                  </div>
                </div>

                {/* Decorative corner */}
                <div className="absolute top-2 right-2 text-2xl text-wedding-gold opacity-50">
                  ✦
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Important note */}
        <motion.div
          className="bg-gradient-to-br from-[#3D0A2F] via-[#5A0F2C] to-[#1A0A0F] text-white rounded-xl p-6 md:p-8 shadow-xl text-center"
          variants={itemVariants}
        >
          <p className="italic">
            Please arrive 15 minutes early. Formal attire is requested.
            Photography will be available.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
