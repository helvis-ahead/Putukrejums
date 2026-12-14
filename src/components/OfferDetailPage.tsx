/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Users, 
  Calendar, 
  Phone, 
  ArrowRight,
  ChevronRight,
  HelpCircle,
  ShieldCheck,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OfferData, OFFERS_DATA } from '../data/offersData';

interface OfferDetailPageProps {
  offer: OfferData;
  onNavigate: (sectionId: string) => void;
}

export default function OfferDetailPage({ offer, onNavigate }: OfferDetailPageProps) {
  const [selectedImage, setSelectedImage] = useState<string>(offer.image);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Other offers excluding current one
  const otherOffers = OFFERS_DATA.filter((item) => item.id !== offer.id).slice(0, 4);

  return (
    <div className="bg-brand-bg min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb & Back button */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-brand-border">
          <button
            onClick={() => onNavigate('piedavajums')}
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-dark hover:text-brand-lilac-medium transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
            <span>Atpakaļ uz visiem piedāvājumiem</span>
          </button>

          <div className="hidden sm:flex items-center space-x-2 text-xs text-brand-dark/60">
            <span className="cursor-pointer hover:text-brand-lilac-medium" onClick={() => onNavigate('hero')}>Sākums</span>
            <ChevronRight className="w-3.5 h-3.5 text-brand-border" />
            <span className="cursor-pointer hover:text-brand-lilac-medium" onClick={() => onNavigate('piedavajums')}>Piedāvājums</span>
            <ChevronRight className="w-3.5 h-3.5 text-brand-border" />
            <span className="text-brand-dark font-bold truncate max-w-[160px]">{offer.title}</span>
          </div>
        </div>

        {/* Top Header Information */}
        <div className="mb-8 lg:mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-block bg-brand-lilac-badge text-brand-dark border border-brand-lilac-border font-bold text-xs uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full shadow-xs">
              {offer.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-brand-lilac-soft border border-brand-lilac-border/70 text-brand-dark text-xs font-semibold px-3 py-1.5 rounded-full">
              <Clock className="w-3.5 h-3.5 text-brand-lilac-medium" />
              {offer.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-brand-lilac-badge border border-brand-lilac-border text-brand-dark text-xs font-bold px-3 py-1.5 rounded-full">
              <Tag className="w-3.5 h-3.5 text-brand-lilac-medium" />
              {offer.price}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-brand-dark tracking-tight leading-tight mb-3">
            {offer.title}
          </h1>
          <p className="text-brand-dark/75 text-base sm:text-lg max-w-3xl leading-relaxed">
            {offer.subtitle}
          </p>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Media Showcase & Detailed Description */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Visual Showcase (Main image + interactive gallery thumbnails) */}
            <div className="space-y-3">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-xs bg-white border border-brand-border">
                <img
                  src={selectedImage}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Gallery Thumbnails */}
              {offer.gallery && offer.gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {offer.gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        selectedImage === imgUrl 
                          ? 'border-brand-dark ring-2 ring-brand-lilac/30' 
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${offer.title} ${idx + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Comprehensive Description */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-brand-border shadow-xs space-y-3">
              <h2 className="text-xl font-bold text-brand-dark">
                Par šo piedāvājumu
              </h2>
              <p className="text-brand-dark/80 text-sm sm:text-base leading-relaxed">
                {offer.fullDescription}
              </p>
            </div>

            {/* Activities & Program Breakdown */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-brand-lilac-medium" />
                <h2 className="text-xl font-bold text-brand-dark">
                  Aktivitātes & Programma
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {offer.activities.map((act, index) => {
                  return (
                    <div 
                      key={index}
                      className="p-5 bg-white rounded-2xl border-2 border-brand-lilac-border/70 shadow-xs hover:border-brand-lilac transition-all"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-3 h-3 rounded-full bg-brand-lilac-medium shrink-0 mt-1.5" />
                        <div>
                          <h3 className="font-bold text-sm sm:text-base text-brand-dark mb-1">
                            {act.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-brand-dark/75 leading-relaxed">
                            {act.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Key Inclusions / Features List */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-brand-border/80 shadow-xs space-y-4">
              <h2 className="text-lg sm:text-xl font-bold text-brand-dark">
                Galvenās priekšrocības un iekļautais serviss
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {offer.features.map((feat, index) => (
                  <li key={index} className="flex items-start space-x-2.5 text-xs sm:text-sm text-brand-dark/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suitable For */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-brand-lilac-medium" />
                <h3 className="text-base sm:text-lg font-bold text-brand-dark">
                  Kam šis pakalpojums ir vispiemērotākais?
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {offer.suitableFor.map((audience, idx) => (
                  <span 
                    key={idx}
                    className="bg-brand-lilac-badge border border-brand-lilac-border/80 text-brand-dark font-semibold text-xs sm:text-sm px-3.5 py-1.5 rounded-full"
                  >
                    ✓ {audience}
                  </span>
                ))}
              </div>
            </div>

            {/* FAQ Specific to Offer */}
            {offer.faq && offer.faq.length > 0 && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-brand-lilac-medium" />
                  <h2 className="text-xl font-bold text-brand-dark">
                    Biežāk uzdotie jautājumi
                  </h2>
                </div>

                <div className="space-y-3">
                  {offer.faq.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div 
                        key={idx}
                        className="bg-white border border-brand-border rounded-2xl overflow-hidden shadow-xs"
                      >
                        <button
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full text-left p-4 sm:p-5 font-semibold text-sm sm:text-base text-brand-dark flex items-center justify-between cursor-pointer hover:bg-brand-lilac-soft/60 transition-colors"
                        >
                          <span>{item.question}</span>
                          <span className="text-brand-lilac-medium text-lg font-mono ml-4">
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-brand-dark/75 leading-relaxed border-t border-brand-border">
                                {item.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Sticky Booking & Information Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            
            {/* Booking Action Box */}
            <div className="bg-white rounded-3xl border border-brand-lilac-border p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 left-0 h-1 bg-brand-lilac" />
              
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-dark block mb-1">
                  Pakalpojuma cena
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
                    {offer.price}
                  </span>
                </div>
                {offer.priceNote && (
                  <p className="text-xs text-brand-dark/70 mt-1.5">
                    {offer.priceNote}
                  </p>
                )}
              </div>

              <div className="space-y-3 py-4 border-y border-brand-border/80 text-xs sm:text-sm text-brand-dark">
                <div className="flex items-center justify-between">
                  <span className="text-brand-dark/70">Ilgums:</span>
                  <span className="font-bold text-brand-dark">{offer.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-brand-dark/70">Lokācija:</span>
                  <span className="font-bold">Putukrējums, Piņķi</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-brand-dark/70">Pieejamība:</span>
                  <span className="font-bold text-emerald-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                    Pēc iepriekšējas rezervācijas
                  </span>
                </div>
              </div>

              {/* Primary Call to Action */}
              <button
                onClick={() => onNavigate('rezervacija')}
                className="w-full py-3.5 bg-brand-primary hover:bg-brand-primary-hover text-white font-medium uppercase tracking-[0.14em] text-xs rounded-full shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-white" strokeWidth={1.6} />
                <span>Pieteikt / Rezervēt tagad</span>
              </button>

              {/* Direct Phone Support */}
              <div className="pt-2 text-center">
                <p className="text-xs text-brand-dark/70 mb-2">
                  Vēlaties precizēt detaļas vai saņemt konsultāciju?
                </p>
                <a
                  href="tel:+37120205440"
                  className="inline-flex items-center justify-center space-x-2 text-brand-dark hover:text-brand-lilac-dark font-medium text-sm transition-colors py-2.5 px-4 rounded-full bg-white hover:bg-brand-lilac-soft w-full border border-brand-lilac-light hover:border-brand-lilac"
                >
                  <Phone className="w-4 h-4 text-brand-lilac" strokeWidth={1.6} />
                  <span>+371 20205440</span>
                </a>
              </div>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-brand-dark/70">
                <ShieldCheck className="w-4 h-4 text-brand-lilac" strokeWidth={1.6} />
                <span>Droša rezervācija & individuāla pieeja</span>
              </div>
            </div>

            {/* Quick Contact Box */}
            <div className="bg-brand-blush rounded-2xl p-5 border border-brand-border text-center space-y-1.5">
              <p className="text-xs font-semibold text-brand-dark">
                Kombinējiet pakalpojumus!
              </p>
              <p className="text-xs text-brand-dark/75 leading-relaxed">
                Jebkuru no šīm aktivitātēm varat ērti apvienot ar telpu nomu un mini pankūciņu cepšanu.
              </p>
            </div>

          </div>

        </div>

        {/* Other Offers Section */}
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-brand-border">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                Apskatiet arī citus
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-sans text-brand-dark">
                Citi mūsu piedāvājumi
              </h2>
            </div>

            <button
              onClick={() => onNavigate('piedavajums')}
              className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-brand-dark hover:text-brand-lilac-medium transition-colors cursor-pointer"
            >
              <span>Visi piedāvājumi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {otherOffers.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onNavigate(`piedavajums/${item.id}`);
                }}
                className="group cursor-pointer select-none flex flex-col"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden relative shadow-xs group-hover:shadow-md transition-all duration-300 group-hover:scale-102 border border-brand-border group-hover:border-brand-lilac-border">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-center justify-center p-3">
                    <h4 className="font-sans text-xs sm:text-sm font-bold text-white text-center leading-tight">
                      {item.title}
                    </h4>
                  </div>
                </div>
                <span className="mt-2 text-center block text-xs sm:text-sm font-semibold text-brand-dark group-hover:text-brand-lilac-medium transition-colors">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
