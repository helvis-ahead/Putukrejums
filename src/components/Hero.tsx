/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sparkles, Calendar, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const HERO_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Putukrējums svētku dekorācijas un rozā baloni',
    tagline: 'Burvīgs svētku noformējums'
  },
  {
    url: 'https://images.unsplash.com/photo-1566371486490-560ded239fe6?auto=format&fit=crop&w=1200&q=80',
    alt: 'Gaišas un plašas svinību telpas bērniem',
    tagline: 'Mājīgas 120m² telpas svinībām'
  },
  {
    url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1200&q=80',
    alt: 'Gardas mini pankūciņas bērnu pasākumos',
    tagline: 'Svaigi ceptas mini pankūciņas'
  },
  {
    url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Radošas bērnu meistarklases un darbnīcas',
    tagline: 'Aizraujošas meistarklases'
  }
];

export default function Hero({ onNavigate }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? HERO_IMAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  };

  return (
    <section id="hero" className="relative pt-10 pb-12 md:pt-16 md:pb-20 flex items-center overflow-hidden bg-brand-lilac-soft">
      {/* Subtle lilac & blush ambient glows */}
      <div className="absolute top-10 left-5 w-80 h-80 bg-brand-lilac-light/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-5 w-80 h-80 bg-brand-blush/80 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Text content side */}
          <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="self-center lg:self-start mb-3"
            >
              <span className="inline-flex items-center gap-2 text-brand-dark-soft font-medium uppercase tracking-[0.22em] text-[11px] sm:text-xs">
                <span>Izaugsmes un atpūtas vieta</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display text-brand-dark leading-[1.1] mb-4 sm:mb-5 text-center lg:text-left font-medium tracking-tight"
            >
              Telpas, kas rada <br />
              <span className="text-brand-lilac-dark">
                svētku sajūtu
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-2 text-sm sm:text-base text-brand-dark/80 leading-relaxed max-w-xl mx-auto lg:mx-0 text-center lg:text-left"
            >
              "Putukrējuma" telpas ir lieliski piemērotas tam, lai visu vecumu apmeklētāji tajās justos pacilāti, droši un bezrūpīgi. Atrodamies tuvu Rīgai, Jūrmalai un Mārupei — ērti sasniedzamā un mierīgā vietā Piņķos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              <button
                onClick={() => onNavigate('rezervacija')}
                className="w-full sm:w-auto bg-brand-primary hover:bg-brand-primary-hover text-white font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs uppercase tracking-[0.14em] shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center space-x-2.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-white" strokeWidth={1.6} />
                <span>Pārbaudīt brīvos laikus</span>
              </button>
              
              <button
                onClick={() => onNavigate('par-mums')}
                className="w-full sm:w-auto bg-white hover:bg-brand-blush border border-brand-lilac-light hover:border-brand-lilac text-brand-dark font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs uppercase tracking-[0.14em] shadow-xs hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2.5 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-brand-lilac" strokeWidth={1.6} />
                <span>Sazinies ar mums</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-brand-border/80 grid grid-cols-3 gap-3 sm:flex sm:items-center sm:justify-start sm:space-x-8 text-center sm:text-left"
            >
              <div className="bg-white/80 border border-brand-border rounded-2xl p-2.5 sm:p-0 sm:bg-transparent sm:border-0">
                <span className="block font-display font-medium text-lg sm:text-2xl text-brand-dark">120+ m²</span>
                <span className="text-[11px] sm:text-xs leading-tight block text-brand-dark-soft">Plaša rotaļu telpa</span>
              </div>
              <div className="hidden sm:block h-8 w-px bg-brand-lilac-border" />
              <div className="bg-white/80 border border-brand-border rounded-2xl p-2.5 sm:p-0 sm:bg-transparent sm:border-0">
                <span className="block font-display font-medium text-lg sm:text-2xl text-brand-dark">līdz 40</span>
                <span className="text-[11px] sm:text-xs leading-tight block text-brand-dark-soft">Viesu ietilpība</span>
              </div>
              <div className="hidden sm:block h-8 w-px bg-brand-lilac-border" />
              <div className="bg-white/80 border border-brand-border rounded-2xl p-2.5 sm:p-0 sm:bg-transparent sm:border-0">
                <span className="block font-display font-medium text-lg sm:text-2xl text-brand-dark">100%</span>
                <span className="text-[11px] sm:text-xs leading-tight block text-brand-dark-soft">Prieka & siltuma</span>
              </div>
            </motion.div>
          </div>

          {/* Slider Collage Side */}
          <div className="lg:col-span-6 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-video sm:aspect-[4/3] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-xl shadow-brand-dark/5 border-4 border-white bg-white"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <img
                    src={HERO_IMAGES[currentIndex].url}
                    alt={HERO_IMAGES[currentIndex].alt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Bottom tag with joyful styling */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent p-5 sm:p-6 flex items-end">
                    <span className="text-brand-dark text-xs sm:text-sm font-bold bg-white/95 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full shadow-md backdrop-blur-xs border border-brand-lilac-border flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-brand-lilac-medium" />
                      {HERO_IMAGES[currentIndex].tagline}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Navigation controls */}
              <button
                onClick={handlePrev}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white text-brand-dark hover:text-brand-lilac-medium p-2.5 rounded-full shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer focus:outline-none"
                aria-label="Iepriekšējais attēls"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white text-brand-dark hover:text-brand-lilac-medium p-2.5 rounded-full shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer focus:outline-none"
                aria-label="Nākamais attēls"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Carousel indicators */}
              <div className="absolute top-4 right-4 flex space-x-1.5 bg-black/40 backdrop-blur-xs px-3 py-1.5 rounded-full">
                {HERO_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === idx ? 'w-5 bg-brand-lilac-medium' : 'w-2 bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
