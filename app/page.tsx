"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { WeddingProvider } from "@/contexts/WeddingContext";
import { WelcomeScreen } from "@/components/wedding/WelcomeScreen";
import { Hero } from "@/components/wedding/Hero";
import { QuranVerse } from "@/components/wedding/QuranVerse";
import { OurStory } from "@/components/wedding/OurStory";
import { Countdown } from "@/components/wedding/Countdown";
import { EventsTimeline } from "@/components/wedding/EventsTimeline";
import { WeddingGallery } from "@/components/wedding/Gallery";
import { VenueMap } from "@/components/wedding/VenueMap";
import { FoodMenuMarquee } from "@/components/wedding/FoodMenuMarquee";
import { RSVPForm } from "@/components/wedding/RSVPForm";
import { DuaSection } from "@/components/wedding/DuaSection";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Footer } from "@/components/wedding/Footer";
import { Play, Pause } from "lucide-react";

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleEnterInvitation = () => {
    setShowWelcome(false);
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <WeddingProvider>
      <main>
        <audio ref={audioRef} loop>
          <source src="/music/Mai-Pottu.mp3" type="audio/mpeg" />
        </audio>
        <LanguageSwitcher />
        {!showWelcome && (
          <button
            onClick={toggleMusic}
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 text-white bg-white/10 backdrop-blur-md border border-white/20 rounded-full shadow-[0_8px_25px_rgba(0,0,0,0.4)] hover:bg-white/20 transition-all duration-300"
            aria-label={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </button>
        )}
        <AnimatePresence mode="wait">
          {showWelcome ? (
            <WelcomeScreen key="welcome" onEnter={handleEnterInvitation} />
          ) : (
            <div key="main">
              <Hero />
              <QuranVerse />
              <OurStory />
              <Countdown />
              <EventsTimeline />
              <WeddingGallery />
              <VenueMap />
              <FoodMenuMarquee />
              <RSVPForm />
              <DuaSection />
              <Footer />
            </div>
          )}
        </AnimatePresence>
      </main>
    </WeddingProvider>
  );
}
