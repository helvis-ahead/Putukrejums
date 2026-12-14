/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Sākums' },
    { id: 'piedavajums', label: 'Mūsu Piedāvājums' },
    { id: 'cenas', label: 'Cenas' },
    { id: 'galerija', label: 'Galerija' },
    { id: 'par-mums', label: 'Par Mums' },
    { id: 'rezervacija', label: 'Rezervēt' },
  ];

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-border py-3 sm:py-3.5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <button
              onClick={() => handleNavClick('hero')}
              className="text-left focus:outline-none group cursor-pointer transition-opacity hover:opacity-90"
              aria-label="Putukrējums sākumlapa"
            >
              <BrandLogo variant="dark" size="sm" showSubtitle={true} />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-7 lg:space-x-8">
              {navItems.map((item) => {
                const isCurrentActive = 
                  activeSection === item.id || 
                  (item.id === 'piedavajums' && activeSection.startsWith('piedavajums'));

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative font-medium text-xs uppercase tracking-[0.14em] transition-all duration-200 py-1.5 cursor-pointer whitespace-nowrap ${
                      isCurrentActive
                        ? 'text-brand-dark font-semibold'
                        : 'text-brand-dark/75 hover:text-brand-lilac-dark'
                    }`}
                  >
                    {item.label}
                    {isCurrentActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-lilac rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-5">
              <a
                href="tel:+37120205440"
                className="flex items-center space-x-2 text-brand-dark hover:text-brand-lilac-dark transition-colors text-xs lg:text-sm font-medium group whitespace-nowrap"
              >
                <div className="w-8 h-8 rounded-full bg-brand-lilac-soft text-brand-dark group-hover:bg-brand-lilac-light/40 transition-colors flex items-center justify-center border border-brand-border">
                  <Phone className="w-4 h-4 text-brand-lilac" strokeWidth={1.6} />
                </div>
                <span>+371 20205440</span>
              </a>
              <button
                onClick={() => handleNavClick('rezervacija')}
                className="px-6 py-2.5 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full font-medium uppercase text-xs tracking-[0.14em] shadow-xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center space-x-2 cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 text-white" strokeWidth={1.6} />
                <span>Rezervēt</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center space-x-2">
              <a
                href="tel:+37120205440"
                className="w-10 h-10 rounded-full bg-brand-lilac-badge text-brand-dark hover:bg-brand-lilac-light transition-colors flex items-center justify-center shadow-xs"
                title="Zvanīt"
                aria-label="Zvanīt +371 20205440"
              >
                <Phone className="w-4 h-4 text-brand-lilac-medium" />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-10 h-10 rounded-full bg-brand-lilac-badge hover:bg-brand-lilac-light transition-colors text-brand-dark flex items-center justify-center focus:outline-none cursor-pointer"
                aria-label="Atvērt izvēlni"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-brand-dark/60 backdrop-blur-xs z-50 md:hidden"
            />

            {/* Menu Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-[84vw] max-w-[320px] bg-white z-50 shadow-2xl p-6 pt-6 md:hidden flex flex-col justify-between border-l border-brand-border overflow-y-auto"
            >
              <div>
                {/* Header inside drawer */}
                <div className="flex items-center justify-between pb-4 border-b border-brand-border mb-6">
                  <div className="text-left">
                    <BrandLogo variant="dark" size="sm" showSubtitle={true} />
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-9 h-9 rounded-full bg-brand-lilac-soft hover:bg-brand-lilac-badge text-brand-dark flex items-center justify-center focus:outline-none cursor-pointer"
                    aria-label="Aizvērt izvēlni"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Nav items list */}
                <div className="flex flex-col space-y-2">
                  {navItems.map((item) => {
                    const isCurrentActive = 
                      activeSection === item.id || 
                      (item.id === 'piedavajums' && activeSection.startsWith('piedavajums'));

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`text-left py-3 px-4 rounded-2xl transition-all font-semibold text-sm flex items-center justify-between cursor-pointer ${
                          isCurrentActive
                            ? 'bg-brand-lilac-badge text-brand-dark font-bold'
                            : 'text-brand-dark/80 hover:bg-brand-lilac-soft/60 active:bg-brand-lilac-badge'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isCurrentActive && (
                          <span className="w-2 h-2 rounded-full bg-brand-dark" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Quick Contact & CTA in Drawer */}
              <div className="space-y-3 border-t border-brand-border pt-5 mt-6">
                <a
                  href="tel:+37120205440"
                  className="flex items-center justify-center space-x-2 text-brand-dark hover:text-brand-lilac-medium font-semibold text-sm bg-brand-lilac-soft/60 border border-brand-lilac-border/60 py-3 px-4 rounded-xl shadow-xs"
                >
                  <Phone className="w-4 h-4 text-brand-lilac-medium" />
                  <span>+371 20205440</span>
                </a>
                <button
                  onClick={() => handleNavClick('rezervacija')}
                  className="w-full bg-brand-primary hover:bg-brand-primary-hover text-white font-medium py-3.5 px-4 rounded-full shadow-xs flex items-center justify-center space-x-2 cursor-pointer uppercase text-xs tracking-[0.14em]"
                >
                  <Calendar className="w-4 h-4 text-white" strokeWidth={1.6} />
                  <span>Rezervēt svinības</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
