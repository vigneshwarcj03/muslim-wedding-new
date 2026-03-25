"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_SECTIONS } from "@/lib/constants";
import { containerVariants, itemVariants } from "@/lib/animations";
import { X } from "lucide-react";

const galleryImages = {
  engagement: [
    {
      id: 1,
      title: "The Proposal",
      alt: "Engagement photo 1",
      src: "/images/engagement1.jfif",
    },
    {
      id: 2,
      title: "Golden Hour",
      alt: "Engagement photo 2",
      src: "/images/engagement2.jfif",
    },
    {
      id: 3,
      title: "Together",
      alt: "Engagement photo 3",
      src: "/images/engagement3.jfif",
    },
  ],
  prewedding: [
    {
      id: 4,
      title: "Pre-Wedding Shoot",
      alt: "Pre-wedding photo 1",
      src: "/images/pre1.jfif",
    },
    {
      id: 5,
      title: "Candid Moment",
      alt: "Pre-wedding photo 2",
      src: "/images/pre2.jfif",
    },
    {
      id: 6,
      title: "Sunset Love",
      alt: "Pre-wedding photo 3",
      src: "/images/pre3.jfif",
    },
  ],
  family: [
    {
      id: 7,
      title: "Family Portrait",
      alt: "Family photo 1",
      src: "/images/fam1.jfif",
    },
    {
      id: 8,
      title: "Together Forever",
      alt: "Family photo 2",
      src: "/images/fam2.jfif",
    },
    {
      id: 9,
      title: "Joy and Laughter",
      alt: "Family photo 3",
      src: "/images/fam3.jfif",
    },
  ],
};

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages.engagement)[0] | null
  >(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("engagement");

  const images = galleryImages[activeSection as keyof typeof galleryImages];

  /* ---------- Navigation ---------- */

  const nextImage = () => {
    const next = (currentIndex + 1) % images.length;
    setCurrentIndex(next);
    setSelectedImage(images[next]);
  };

  const prevImage = () => {
    const prev = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(prev);
    setSelectedImage(images[prev]);
  };

  /* ---------- Auto slideshow ---------- */

  useEffect(() => {
    if (!selectedImage) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % images.length;
        setSelectedImage(images[next]);
        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedImage, images]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-24 overflow-hidden">
      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Title */}
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] mb-4 tracking-wide">
            Gallery
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-wedding-gold to-transparent mx-auto" />
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="flex justify-center gap-4 mb-12 flex-wrap"
          variants={itemVariants}
        >
          {GALLERY_SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-6 py-2 rounded-full font-medium tracking-wide transition-all duration-300 backdrop-blur-xl border ${
                activeSection === section.id
                  ? "bg-white/25 text-white border border-white/40 shadow-[0_8px_30px_rgba(255,255,255,0.15)]"
                  : "bg-white/10 text-white/80 border border-white/20 hover:bg-white/20 hover:text-white"
              }`}
            >
              {section.name}
            </button>
          ))}
        </motion.div>

        {/* Masonry Gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {images.map((image) => (
              <motion.div
                key={image.id}
                className="relative rounded-xl overflow-hidden cursor-pointer group backdrop-blur-xl bg-white/5 border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.4)]"
                onClick={() => {
                  setSelectedImage(image);
                  setCurrentIndex(images.indexOf(image));
                }}
                whileHover={{ scale: 1.03 }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-64 md:h-80 lg:h-122 object-cover transition-all duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 text-white text-sm md:text-sm backdrop-blur-xl bg-white/10 border border-white/20 px-3 py-1 md:px-4 md:py-2 rounded-lg shadow-md">
                  <p className="font-semibold text-base md:text-lg">
                    {image.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-2xl z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full max-h-[90vh] backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-3 md:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                className="absolute -top-10 md:-top-12 right-0 text-white hover:text-wedding-gold z-10"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-6 h-6 md:w-8 md:h-8" />
              </button>

              {/* Prev */}
              <button
                onClick={prevImage}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 text-white/60 text-2xl md:text-4xl hover:text-white transition-all z-10"
              >
                ←
              </button>

              {/* Next */}
              <button
                onClick={nextImage}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-white/60 text-2xl md:text-4xl hover:text-white transition-all z-10"
              >
                →
              </button>

              <div className="flex flex-col items-center justify-center">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="rounded-lg max-h-[75vh] md:max-h-[85vh] w-auto object-contain shadow-2xl"
                />

                <p className="text-center text-white/80 mt-4 md:mt-6 text-base md:text-lg tracking-wide">
                  {selectedImage.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
