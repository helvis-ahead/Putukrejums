/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import SpacesAndPrices from './components/SpacesAndPrices';
import Offers from './components/Offers';
import OfferDetailPage from './components/OfferDetailPage';
import Gallery from './components/Gallery';
import About from './components/About';
import FAQ from './components/FAQ';
import Booking from './components/Booking';
import Footer from './components/Footer';
import { getOfferById } from './data/offersData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (hash && hash !== 'buj') return hash;
    }
    return 'hero';
  });

  // Sync hash changes with state (for browser back/forward and direct links)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash || hash === 'buj') {
        setActiveSection('hero');
        return;
      }
      setActiveSection(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update URL hash and automatically scroll to top on navigation
  useEffect(() => {
    const currentHash = window.location.hash.replace(/^#\/?/, '');
    if (activeSection === 'hero') {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    } else if (currentHash !== activeSection) {
      window.location.hash = activeSection;
    }

    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }, [activeSection]);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  // Check if current activeSection is an offer detail subpage (e.g., 'piedavajums/dekoracijas')
  const isOfferDetail = activeSection.startsWith('piedavajums/') || activeSection.startsWith('offer-');
  const offerId = isOfferDetail 
    ? activeSection.replace(/^piedavajums\//, '').replace(/^offer-/, '')
    : null;
  const currentOffer = offerId ? getOfferById(offerId) : null;

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-brand-purple-soft selection:text-brand-dark overflow-x-hidden bg-brand-bg">
      
      {/* Sticky Header */}
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Multi-Page Content Area */}
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="w-full"
          >
            {/* Offer Detail Page (Single design template with dynamic text & activities) */}
            {currentOffer ? (
              <OfferDetailPage offer={currentOffer} onNavigate={handleNavigate} />
            ) : (
              <>
                {activeSection === 'hero' && (
                  <>
                    <Hero onNavigate={handleNavigate} />
                    <Features onNavigate={handleNavigate} />
                    <SpacesAndPrices onNavigate={handleNavigate} />
                    <Offers onNavigate={handleNavigate} />
                    <Gallery onNavigate={handleNavigate} />
                    <About />
                    <FAQ />
                    <Booking />
                  </>
                )}

                {activeSection === 'cenas' && (
                  <>
                    <div className="bg-brand-lilac-soft py-12 sm:py-16 border-b border-brand-border text-center">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
                          Svinību Noma & Pakalpojumi
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium font-display text-brand-dark tracking-tight">
                          Cenas & <span className="text-brand-lilac-dark">Telpu Noma</span>
                        </h1>
                        <p className="mt-3 text-brand-dark/75 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                          Mājīgas, gaišas un plašas 120m² svinību telpas bērnu ballītēm, radošām darbnīcām un meistarklasēm Piņķos. Apskati mūsu cenrādi un aprīkojumu!
                        </p>
                      </div>
                    </div>
                    <SpacesAndPrices onNavigate={handleNavigate} hideHeader={true} />
                  </>
                )}

                {activeSection === 'piedavajums' && (
                  <>
                    <div className="bg-brand-lilac-soft py-12 sm:py-16 border-b border-brand-border text-center">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
                          Plašs Programmu & Pakalpojumu Klāsts
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium font-display text-brand-dark tracking-tight">
                          Mūsu <span className="text-brand-lilac-dark">Piedāvājums</span>
                        </h1>
                        <p className="mt-3 text-brand-dark/75 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                          No tematiska stila dekorācijām un hēlija baloniem līdz aizraujošām meistarklasēm un restorāna līmeņa mini pankūciņu stacijai Jūsu pasākumā. Uzklikšķiniet uz jebkura piedāvājuma, lai skatītu pilnu programmu!
                        </p>
                      </div>
                    </div>
                    <Offers onNavigate={handleNavigate} hideHeader={true} />
                  </>
                )}

                {activeSection === 'galerija' && (
                  <>
                    <div className="bg-brand-blush py-12 sm:py-16 border-b border-brand-border text-center">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
                          Mūsu skaistie mirkļi
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium font-display text-brand-dark tracking-tight">
                          Atmiņu <span className="text-brand-lilac-dark">Galerija</span>
                        </h1>
                      </div>
                    </div>
                    <Gallery onNavigate={handleNavigate} />
                  </>
                )}

                {activeSection === 'par-mums' && (
                  <>
                    <div className="bg-brand-lilac-soft py-12 sm:py-16 border-b border-brand-border text-center">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
                          Mūsu misija un stāsts
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium font-display text-brand-dark tracking-tight">
                          Par Mums & <span className="text-brand-lilac-dark">Saziņa</span>
                        </h1>
                        <p className="mt-3 text-brand-dark/75 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                          "Putukrējums" ir radīts ar lielu sirds siltumu, lai dāvātu bērniem drošu un radošu spēļu vidi, bet vecākiem – mierpilnu atpūtu un bezrūpīgus svētkus.
                        </p>
                      </div>
                    </div>
                    <About />
                  </>
                )}

                {activeSection === 'rezervacija' && (
                  <>
                    <div className="bg-brand-lilac-soft py-12 sm:py-16 border-b border-brand-border text-center">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
                          Tiešsaistes rezervācija
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium font-display text-brand-dark tracking-tight">
                          Rezervē savu <span className="text-brand-lilac-dark">ballīti</span>
                        </h1>
                        <p className="mt-3 text-brand-dark/75 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                          Izvēlies sev ērtāko datumu un laiku mūsu tiešsaistes kalendārā. Pēc veiksmīgas rezervācijas mēs ar Jums sazināsimies un nosūtīsim avansa rēķinu datuma drošai nostiprināšanai.
                        </p>
                      </div>
                    </div>
                    <Booking />
                  </>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer & Map & Policies */}
      <Footer />
    </div>
  );
}
