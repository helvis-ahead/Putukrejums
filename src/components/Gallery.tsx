/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryItem } from '../types';

interface GalleryProps {
  onNavigate?: (sectionId: string) => void;
}

const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Gaišas un plašas svinību telpas bērnu galdam',
    category: 'telpas',
    image: 'https://images.unsplash.com/photo-1566371486490-560ded239fe6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-2',
    title: 'Bērnu rotaļu namiņi un drošas rotaļlietas',
    category: 'telpas',
    image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-3',
    title: 'Mīkstais bumbu baseins ar slidkalniņu',
    category: 'telpas',
    image: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-4',
    title: 'Krāšņs pasteļtoņu hēlija balonu noformējums',
    category: 'dekoracijas',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-5',
    title: 'Grezns un stilīgs fotostūris dzimšanas dienā',
    category: 'dekoracijas',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-6',
    title: 'Mēbeļu un bērnu galdu svētku klājums',
    category: 'dekoracijas',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-7',
    title: 'Radoša T-kreklu apgleznošanas meistarklase bērniem',
    category: 'meistarklases',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-8',
    title: 'Ziedu vainagu un kompozīciju veidošanas darbnīca',
    category: 'meistarklases',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-9',
    title: 'Lutinoša SPA ballīte un sejas maskas meitenēm',
    category: 'meistarklases',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-10',
    title: 'Svaigi ceptas mini pankūciņas ar zemenēm un mērcēm',
    category: 'pankucinas',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-11',
    title: 'Gardi deserti un zemeņu pankūkas pasākumā',
    category: 'pankucinas',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-12',
    title: 'Garda svētku kūka un saldumu galds Putukrējumā',
    category: 'dekoracijas',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&w=800&q=80'
  }
];

export default function Gallery({ onNavigate }: GalleryProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const filteredPhotos = GALLERY_IMAGES;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev === 0 ? filteredPhotos.length - 1 : (prev ?? 0) - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => ((prev ?? 0) + 1) % filteredPhotos.length);
    }
  };

  return (
    <section id="galerija" className="py-16 md:py-20 bg-brand-blush/65 relative border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Photo grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative cursor-pointer overflow-hidden rounded-2xl aspect-[4/3] bg-white border border-brand-border group shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                onClick={() => setActivePhotoIndex(index)}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                
                {/* Minimalist overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-5">
                  <div className="bg-brand-dark/80 backdrop-blur-xs p-2 rounded-full absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-white font-sans font-semibold text-xs sm:text-sm leading-snug">
                    {photo.title}
                  </p>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-lilac-light mt-1 block">
                    {photo.category === 'telpas' && 'Telpas & Aprīkojums'}
                    {photo.category === 'dekoracijas' && 'Skaistas Dekorācijas'}
                    {photo.category === 'meistarklases' && 'Radoša Meistarklase'}
                    {photo.category === 'pankucinas' && 'Mājas pankūciņas'}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Editorial CTA */}
        <div className="mt-16 sm:mt-20 text-center max-w-2xl mx-auto pt-10 sm:pt-12 border-t border-brand-border">
          <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
            Plāno savus svētkus
          </span>
          <h3 className="text-2xl sm:text-3xl font-medium font-display text-brand-dark tracking-tight mb-3 leading-snug">
            Vēlies radīt <span className="text-brand-lilac-dark">neaizmirstamus mirkļus?</span>
          </h3>
          <p className="text-brand-dark/75 text-sm sm:text-base leading-relaxed mb-6">
            Nodrošiniet savu vēlamo datumu un laiku jau šodien. Izmantojiet mūsu tiešsaistes kalendāru, lai veiktu ātru un ērtu rezervāciju dažu minūšu laikā.
          </p>
          <button
            onClick={() => {
              if (onNavigate) {
                onNavigate('rezervacija');
              } else {
                const element = document.getElementById('rezervacija');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }
            }}
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-brand-primary hover:bg-brand-primary-hover text-white font-medium uppercase tracking-[0.14em] text-xs rounded-full shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer"
          >
            <span>Rezervēt svinības tagad</span>
            <ArrowRight className="w-4 h-4 text-white" strokeWidth={1.6} />
          </button>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activePhotoIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-dark/95 z-50 flex flex-col justify-center items-center p-3 sm:p-8"
              onClick={() => setActivePhotoIndex(null)}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white hover:text-brand-lilac-light p-2.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer z-20"
                onClick={() => setActivePhotoIndex(null)}
                title="Aizvērt"
                aria-label="Aizvērt galeriju"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <div className="relative max-w-4xl w-full flex flex-col items-center">
                
                {/* Previous Button */}
                <button
                  className="absolute left-1 sm:-left-16 top-1/2 -translate-y-1/2 text-white hover:text-brand-lilac-light p-2.5 sm:p-3 bg-black/40 sm:bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer z-10"
                  onClick={handlePrev}
                  title="Iepriekšējais"
                  aria-label="Iepriekšējais attēls"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* Main Lightbox Image */}
                <motion.div
                  key={activePhotoIndex}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-2 rounded-2xl shadow-xl max-h-[70vh] flex items-center justify-center overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={filteredPhotos[activePhotoIndex].image}
                    alt={filteredPhotos[activePhotoIndex].title}
                    className="max-w-full max-h-[65vh] object-contain rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                {/* Next Button */}
                <button
                  className="absolute right-1 sm:-right-16 top-1/2 -translate-y-1/2 text-white hover:text-brand-lilac-light p-2.5 sm:p-3 bg-black/40 sm:bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer z-10"
                  onClick={handleNext}
                  title="Nākamais"
                  aria-label="Nākamais attēls"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              {/* Title & Index Tag in footer of lightbox */}
              <div
                className="text-center mt-4 sm:mt-6 max-w-xl px-4"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="font-sans font-semibold text-sm sm:text-base text-white leading-snug">
                  {filteredPhotos[activePhotoIndex].title}
                </p>
                <p className="text-[11px] text-brand-lilac-light font-medium mt-1 uppercase tracking-wider">
                  Attēls {activePhotoIndex + 1} no {filteredPhotos.length} • {filteredPhotos[activePhotoIndex].category.toUpperCase()}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
