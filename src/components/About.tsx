/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function About() {
  const [formData, setFormData] = useState({
    vards: '',
    epasts: '',
    talrunis: '',
    zinojums: ''
  });
  
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.vards.trim()) {
      errors.vards = 'Vārds ir obligāts lauks';
    }
    if (!formData.epasts.trim()) {
      errors.epasts = 'E-pasts ir obligāts lauks';
    } else if (!/\S+@\S+\.\S+/.test(formData.epasts)) {
      errors.epasts = 'Lūdzu, ievadiet derīgu e-pasta adresi';
    }
    if (!formData.zinojums.trim()) {
      errors.zinojums = 'Ziņojums ir obligāts lauks';
    }
    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        vards: '',
        epasts: '',
        talrunis: '',
        zinojums: ''
      });
    }, 1500);
  };

  return (
    <section id="par-mums" className="py-16 md:py-20 bg-brand-bg relative border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: Iepazīšanās & Loyalty Program */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 sm:space-y-8">
            <div className="bg-brand-lilac-soft border border-brand-border rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xs relative flex-1">
              <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
                Par mums
              </span>
              <h2 className="text-3xl sm:text-4xl font-medium font-display text-brand-dark mb-6 tracking-tight">
                Prieks <span className="text-brand-lilac-dark">iepazīties!</span>
              </h2>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shrink-0 border-2 border-brand-lilac-light ring-4 ring-white shadow-xs">
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
                    alt="Daina Horeva - Putukrējums"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="font-display text-2xl font-medium text-brand-dark">
                    Daina Horeva
                  </h3>
                  <p className="text-xs font-medium text-brand-dark-soft uppercase tracking-[0.16em] mt-1">
                    Divu dēlu mamma un radītāja
                  </p>
                  <p className="mt-3 text-brand-dark/80 text-sm sm:text-base leading-relaxed">
                    "Putukrējums" ir mana sirdslieta un aizraušanās, kurā varu pilnībā izpaust savu radošumu un sniegt Tev jaunāko un labāko — no svētku dekorēšanas un baloniem līdz pašu gatavotām bērnu meistarklasēm.
                  </p>
                </div>
              </div>
              
              <p className="text-brand-dark/70 text-xs sm:text-sm leading-relaxed border-t border-brand-border pt-4">
                Skatīt mūsu ikdienu, jaunās meistarklases un skaistos gaisa balonus var arī sociālajos tīklos. Pievienojies mūsu sekotāju pulkam!
              </p>
            </div>

            {/* Goda Gimene Box */}
            <div className="bg-brand-blush border border-brand-border rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xs">
              <div className="absolute top-0 right-0 bg-brand-primary text-white font-medium px-4 py-1.5 rounded-bl-2xl text-[10px] uppercase tracking-[0.16em]">
                Partnerība
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-white p-3.5 rounded-2xl text-brand-lilac shrink-0 border border-brand-border">
                  <ShieldCheck className="w-6 h-6 text-brand-lilac" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display font-medium text-xl text-brand-dark">
                    Latvijas Goda ģimenes karte (3+)
                  </h4>
                  <p className="text-xs sm:text-sm text-brand-dark/75 mt-1.5 leading-relaxed">
                    Mēs esam priecīgi atbalstīt lielās un kuplās ģimenes! Uzrādot derīgu "3+ Ģimenes karti", mēs piedāvājam īpašas atlaides:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-brand-dark/80">
                    <li className="flex items-center space-x-2">
                      <span className="text-brand-lilac-medium font-bold text-base">•</span>
                      <span><strong className="text-brand-dark">15% atlaide</strong> telpu nomai ballītēm</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="text-brand-lilac-medium font-bold text-base">•</span>
                      <span><strong className="text-brand-dark">15% atlaide</strong> semināriem, meistarklasēm un radošajām darbnīcām</span>
                    </li>
                  </ul>
                  <a
                    href="https://katalogs.godagimene.lv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-brand-dark hover:text-brand-lilac-medium mt-4 transition-colors cursor-pointer"
                  >
                    <span>Vairāk par sadarbības programmu</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-6 bg-white border border-brand-lilac-border rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between shadow-xs">
            <div>
              <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
                Saziņa
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-brand-dark mb-2 tracking-tight">
                Sazinies <span className="text-brand-lilac-dark">ar mums!</span>
              </h3>
              <p className="text-brand-dark/75 text-xs sm:text-sm mb-6 leading-relaxed">
                Uzdod savu jautājumu, pajautā par dekorāciju izstrādi vai meistarklašu pieejamību. Atbildēsim pēc iespējas ātrāk!
              </p>

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-brand-lilac-badge border-2 border-brand-lilac-border rounded-2xl p-6 text-center space-y-3"
                  >
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h4 className="font-sans font-bold text-lg text-brand-dark">
                      Ziņa veiksmīgi nosūtīta!
                    </h4>
                    <p className="text-sm text-brand-dark/80 leading-relaxed">
                      Paldies! Esam saņēmuši Jūsu ziņojumu un sazināsimies ar Jums tuvāko stundu laikā uz norādīto e-pastu vai tālruni.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-bold text-brand-dark hover:text-brand-lilac-medium uppercase tracking-wider mt-4 cursor-pointer"
                    >
                      Nosūtīt jaunu ziņu
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Vārds */}
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                        Tavs vārds <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="vards"
                        value={formData.vards}
                        onChange={handleChange}
                        placeholder="Ieraksti savu vārdu"
                        className={`w-full bg-white rounded-xl border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all ${
                          formErrors.vards ? 'border-red-400' : 'border-brand-border'
                        }`}
                      />
                      {formErrors.vards && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.vards}</p>
                      )}
                    </div>

                    {/* E-pasts & Tālrunis (Grid) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                          Tavs E-pasts <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="epasts"
                          value={formData.epasts}
                          onChange={handleChange}
                          placeholder="info@piemers.lv"
                          className={`w-full bg-white rounded-xl border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all ${
                            formErrors.epasts ? 'border-red-400' : 'border-brand-border'
                          }`}
                        />
                        {formErrors.epasts && (
                          <p className="text-xs text-red-500 mt-1">{formErrors.epasts}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                          Tālrunis (nav obligāts)
                        </label>
                        <input
                          type="tel"
                          name="talrunis"
                          value={formData.talrunis}
                          onChange={handleChange}
                          placeholder="+371 20000000"
                          className="w-full bg-white rounded-xl border border-brand-border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all"
                        />
                      </div>
                    </div>

                    {/* Ziņojums */}
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                        Tavs Ziņojums <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="zinojums"
                        value={formData.zinojums}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Kādas svinības plānojat? Kā mēs varam palīdzēt?"
                        className={`w-full bg-white rounded-xl border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all resize-none ${
                          formErrors.zinojums ? 'border-red-400' : 'border-brand-border'
                        }`}
                      />
                      {formErrors.zinojums && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.zinojums}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-primary hover:bg-brand-primary-hover text-white font-medium py-3.5 px-6 rounded-full shadow-xs hover:shadow-md flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed text-xs uppercase tracking-[0.14em]"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sūta ziņojumu...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-white" strokeWidth={1.6} />
                          <span>Nosūtīt ziņu</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>

            {/* Direct Contacts Info Footer of the card */}
            <div className="mt-8 pt-6 border-t border-brand-border flex flex-col sm:flex-row justify-between gap-4 text-xs sm:text-sm text-brand-dark/80 font-medium">
              <a
                href="mailto:info@putukrejums.lv"
                className="flex items-center space-x-2 hover:text-brand-lilac-medium transition-colors"
              >
                <div className="p-1.5 rounded-lg bg-brand-lilac-badge text-brand-dark">
                  <Mail className="w-3.5 h-3.5 text-brand-lilac-medium" />
                </div>
                <span>info@putukrejums.lv</span>
              </a>
              <a
                href="tel:+37120205440"
                className="flex items-center space-x-2 hover:text-brand-lilac-medium transition-colors"
              >
                <div className="p-1.5 rounded-lg bg-brand-lilac-badge text-brand-dark">
                  <Phone className="w-3.5 h-3.5 text-brand-lilac-medium" />
                </div>
                <span>+371 20205440</span>
              </a>
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-brand-lilac-badge text-brand-dark">
                  <MapPin className="w-3.5 h-3.5 text-brand-lilac-medium" />
                </div>
                <span>Rīgas iela 2A, Piņķi</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
