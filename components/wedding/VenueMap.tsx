"use client";

import { motion } from "framer-motion";
import { EVENTS } from "@/lib/constants";
import { containerVariants, itemVariants } from "@/lib/animations";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function VenueMap() {
  const nikahVenue = EVENTS.find((e) => e.id === "nikah");
  const walimaVenue = EVENTS.find((e) => e.id === "walima");

  const googleMapsLink =
    "https://www.google.com/maps?q=74/52+W+Madha+Church+St+Pudumanaikuppam+Royapuram+Chennai+600013";

  const address =
    "74/52, W Madha Church St, Pudumanaikuppam, Royapuram, Chennai, Tamil Nadu 600013";

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-24 overflow-hidden">
      <motion.div
        className="max-w-5xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Title */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] mb-4 tracking-wide">
            Venue & Location
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-wedding-gold to-transparent mx-auto" />

          <p className="text-wedding-champagne/80 mt-4 text-lg">
            Join us at these beautiful venues to celebrate our special day
          </p>
        </motion.div>

        {/* Venue Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {/* Nikah */}
          {nikahVenue && (
            <motion.div
              className="
  backdrop-blur-xl
  bg-white/10
  border border-white/15
  rounded-3xl
  shadow-[0_8px_32px_rgba(0,0,0,0.25)]
  overflow-hidden
  relative
  before:absolute before:inset-0
  before:bg-gradient-to-br before:from-white/20 before:to-transparent
  before:opacity-40 before:pointer-events-none
"
              variants={itemVariants}
              whileInView="visible"
              initial="hidden"
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.04,
                boxShadow: "0 10px 40px rgba(255, 215, 0, 0.25)",
              }}
            >
              {/* Map */}
              <div
                className="w-full h-48 md:h-64 overflow-hidden rounded-t-3xl"
                style={{ filter: "invert(0.88) hue-rotate(180deg)" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d420.4205844098441!2d80.29358526969978!3d13.10728459869845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526f6a1fe1a815%3A0x6b848f8e62709c75!2sRamjan%20Mahal!5e0!3m2!1sen!2sin!4v1773696339929!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Details */}
              <div className="p-4 md:p-6">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                  {nikahVenue.name}
                </h3>

                <div className="space-y-3 md:space-y-4">
                  <div className="flex gap-3">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5 text-wedding-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-wedding-gold text-sm md:text-base">
                        {nikahVenue.venue}
                      </p>
                      <p className="text-xs md:text-sm text-white/80">
                        {address}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Clock className="w-4 h-4 md:w-5 md:h-5 text-wedding-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-wedding-gold text-sm md:text-base">
                        {nikahVenue.date?.toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                      <p className="text-xs md:text-sm text-white/80">
                        {nikahVenue.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="w-4 h-4 md:w-5 md:h-5 text-wedding-gold flex-shrink-0 mt-1" />
                    <p className="text-xs md:text-sm text-white/80">
                      +1 (555) 123-4567
                    </p>
                  </div>
                </div>

                <a
                  href={googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <motion.button
                    className="w-full mt-4 md:mt-6 py-2 md:py-3 bg-gradient-to-r from-wedding-gold/90 via-wedding-soft-gold/80 to-wedding-gold/90 text-wedding-maroon font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all text-sm md:text-base"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get Directions
                  </motion.button>
                </a>
              </div>
            </motion.div>
          )}

          {/* Walima */}
          {walimaVenue && (
            <motion.div
              className="
  backdrop-blur-xl
  bg-white/10
  border border-white/15
  rounded-3xl
  shadow-[0_8px_32px_rgba(0,0,0,0.25)]
  overflow-hidden
  relative
  before:absolute before:inset-0
  before:bg-gradient-to-br before:from-white/20 before:to-transparent
  before:opacity-40 before:pointer-events-none
"
              variants={itemVariants}
              whileInView="visible"
              initial="hidden"
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.04,
                boxShadow: "0 10px 40px rgba(255, 215, 0, 0.25)",
              }}
            >
              {/* Map */}
              <div
                className="w-full h-48 md:h-64 overflow-hidden rounded-t-3xl"
                style={{ filter: "invert(0.88) hue-rotate(180deg)" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d420.4205844098441!2d80.29358526969978!3d13.10728459869845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526f6a1fe1a815%3A0x6b848f8e62709c75!2sRamjan%20Mahal!5e0!3m2!1sen!2sin!4v1773696339929!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Details */}
              <div className="p-4 md:p-6">
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">
                  {walimaVenue.name}
                </h3>

                <div className="space-y-3 md:space-y-4">
                  <div className="flex gap-3">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5 text-wedding-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-wedding-gold text-sm md:text-base">
                        {walimaVenue.venue}
                      </p>
                      <p className="text-xs md:text-sm text-white/80">
                        {address}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Clock className="w-4 h-4 md:w-5 md:h-5 text-wedding-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-wedding-gold text-sm md:text-base">
                        {walimaVenue.date?.toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                      <p className="text-xs md:text-sm text-white/80">
                        {walimaVenue.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Mail className="w-4 h-4 md:w-5 md:h-5 text-wedding-gold flex-shrink-0 mt-1" />
                    <p className="text-xs md:text-sm text-white/80">
                      info@luxuryresort.com
                    </p>
                  </div>
                </div>

                <a
                  href={googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <motion.button
                    className="w-full mt-4 md:mt-6 py-2 md:py-3 bg-gradient-to-r from-wedding-gold/90 via-wedding-soft-gold/80 to-wedding-gold/90 text-wedding-maroon font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all text-sm md:text-base"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get Directions
                  </motion.button>
                </a>
              </div>
            </motion.div>
          )}
        </div>

        {/* Info */}
        <motion.div
          className="bg-gradient-to-br from-[#3D0A2F] via-[#5A0F2C] to-[#1A0A0F] text-white rounded-xl p-6 md:p-8 shadow-xl"
          variants={itemVariants}
        >
          <h3 className="text-xl md:text-2xl font-bold mb-4">
            Parking & Directions
          </h3>

          <ul className="space-y-2 md:space-y-3 text-sm md:text-base">
            <li className="flex gap-3">
              <span>✓</span>
              <span>Free valet parking available at both venues</span>
            </li>

            <li className="flex gap-3">
              <span>✓</span>
              <span>Prayer facilities available for guests</span>
            </li>

            <li className="flex gap-3">
              <span>✓</span>
              <span>Wheelchair accessible entrances</span>
            </li>

            <li className="flex gap-3">
              <span>✓</span>
              <span>Halal catering provided for all events</span>
            </li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
