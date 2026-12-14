/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Info,
  CalendarCheck2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FormData {
  parentName: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  customTime: string;
  childrenCount: string;
  celebrantAge: string;
  comments: string;
  hasGodaKarte: boolean;
}

export default function Booking() {
  const [formData, setFormData] = useState<FormData>({
    parentName: '',
    phone: '',
    email: '',
    date: '',
    timeSlot: '11:00 - 14:00',
    customTime: '',
    childrenCount: '',
    celebrantAge: '',
    comments: '',
    hasGodaKarte: false
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.parentName.trim()) {
      errors.parentName = 'Lūdzu, ievadiet vārdu un uzvārdu';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Lūdzu, ievadiet tālruņa numuru';
    } else if (!/^[+0-9\s-]{7,16}$/.test(formData.phone.trim())) {
      errors.phone = 'Lūdzu, ievadiet derīgu tālruņa numuru';
    }

    if (!formData.email.trim()) {
      errors.email = 'Lūdzu, ievadiet e-pasta adresi';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      errors.email = 'Lūdzu, ievadiet derīgu e-pasta adresi';
    }

    if (!formData.date) {
      errors.date = 'Lūdzu, izvēlieties vēlamo datumu';
    }

    if (formData.timeSlot === 'custom' && !formData.customTime.trim()) {
      errors.customTime = 'Lūdzu, norādiet vēlamo laiku';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 700);
  };

  const handleReset = () => {
    setFormData({
      parentName: '',
      phone: '',
      email: '',
      date: '',
      timeSlot: '11:00 - 14:00',
      customTime: '',
      childrenCount: '',
      celebrantAge: '',
      comments: '',
      hasGodaKarte: false
    });
    setFormErrors({});
    setIsSuccess(false);
  };

  // Min selectable date (today)
  const todayISO = new Date().toISOString().split('T')[0];

  return (
    <section id="rezervacija" className="py-12 sm:py-16 md:py-20 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Form on Left, Information & Details on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Reservation Form Card (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-brand-border shadow-sm">
            <div className="mb-6">
              <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
                Pieteikuma forma
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium font-display text-brand-dark tracking-tight">
                Rezervē savu <span className="text-brand-lilac-dark">ballīti</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-brand-dark/75 leading-relaxed">
                Izvēlies sev ērtāko datumu un laiku mūsu tiešsaistes formā. Pēc veiksmīgas rezervācijas mēs ar Jums sazināsimies un nosūtīsim avansa rēķinu datuma drošai nostiprināšanai.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-brand-lilac-soft/60 border border-brand-lilac-border rounded-2xl p-6 sm:p-8 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold font-sans text-brand-dark">
                    Paldies! Jūsu pieteikums ir saņemts
                  </h3>
                  
                  <div className="p-4 rounded-xl bg-white border border-brand-lilac-border/80 text-xs sm:text-sm text-brand-dark/85 text-left space-y-2">
                    <p className="font-semibold text-brand-dark">
                      Izvēlētais datums un laiks: {formData.date} ({formData.timeSlot === 'custom' ? formData.customTime : formData.timeSlot})
                    </p>
                    <p>
                      Mēs ar Jums sazināsimies uz tālruni <strong>{formData.phone}</strong> un nosūtīsim <strong>avansa rēķinu (50 €)</strong> datuma drošai nostiprināšanai uz e-pastu: <strong>{formData.email}</strong>.
                    </p>
                    {formData.hasGodaKarte && (
                      <p className="text-brand-dark font-medium">
                        ✓ Piemērota Goda ģimenes (3+) 15% atlaide telpu nomai!
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-brand-dark/60">
                    Jautājumu gadījumā droši zvaniet: +371 20205440
                  </p>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full mt-3 bg-brand-primary hover:bg-brand-primary-hover text-white font-medium py-3 px-6 rounded-full transition-all text-xs uppercase tracking-[0.14em] shadow-xs cursor-pointer"
                  >
                    Nosūtīt vēl vienu pieteikumu
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {/* Parent Name */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                      Vecāka Vārds un Uzvārds <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleInputChange}
                      placeholder="piem., Līga Bērziņa"
                      className={`w-full bg-white rounded-xl border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all ${
                        formErrors.parentName ? 'border-red-400' : 'border-brand-border'
                      }`}
                    />
                    {formErrors.parentName && (
                      <p className="text-xs text-red-500 mt-1">{formErrors.parentName}</p>
                    )}
                  </div>

                  {/* Phone & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                        Tālrunis <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+371 20000000"
                        className={`w-full bg-white rounded-xl border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all ${
                          formErrors.phone ? 'border-red-400' : 'border-brand-border'
                        }`}
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                        E-pasts (rēķinam) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="liga@piemers.lv"
                        className={`w-full bg-white rounded-xl border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all ${
                          formErrors.email ? 'border-red-400' : 'border-brand-border'
                        }`}
                      />
                      {formErrors.email && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Date & Time Slot Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                        Vēlamais Datums <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          name="date"
                          min={todayISO}
                          value={formData.date}
                          onChange={handleInputChange}
                          className={`w-full bg-white rounded-xl border px-4 py-3 text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all ${
                            formErrors.date ? 'border-red-400' : 'border-brand-border'
                          }`}
                        />
                      </div>
                      {formErrors.date && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.date}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                        Vēlamais Laika Bloks <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="timeSlot"
                        value={formData.timeSlot}
                        onChange={handleInputChange}
                        className="w-full bg-white rounded-xl border border-brand-border px-4 py-3 text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all"
                      >
                        <option value="11:00 - 14:00">11:00 - 14:00 (Rīta bloks - Brīvdienās)</option>
                        <option value="16:00 - 19:00">16:00 - 19:00 (Pēcpusdienas bloks - Brīvdienās)</option>
                        <option value="Darba diena (Elastīgs laiks)">Darba diena (Elastīgs laiks pēc vienošanās)</option>
                        <option value="custom">Cits laiks / Meistarklase</option>
                      </select>
                    </div>
                  </div>

                  {/* Custom time if selected */}
                  {formData.timeSlot === 'custom' && (
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                        Norādiet vēlamās stundas <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="customTime"
                        value={formData.customTime}
                        onChange={handleInputChange}
                        placeholder="piemēram, 13:00 - 16:00"
                        className={`w-full bg-white rounded-xl border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all ${
                          formErrors.customTime ? 'border-red-400' : 'border-brand-border'
                        }`}
                      />
                      {formErrors.customTime && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.customTime}</p>
                      )}
                    </div>
                  )}

                  {/* Guests & Celebrant age */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                        Plānotais Bērnu Skaits
                      </label>
                      <input
                        type="text"
                        name="childrenCount"
                        value={formData.childrenCount}
                        onChange={handleInputChange}
                        placeholder="piem., 10 bērni"
                        className="w-full bg-white rounded-xl border border-brand-border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                        Jubilāra Vecums
                      </label>
                      <input
                        type="text"
                        name="celebrantAge"
                        value={formData.celebrantAge}
                        onChange={handleInputChange}
                        placeholder="piem., 5 gadi"
                        className="w-full bg-white rounded-xl border border-brand-border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all"
                      />
                    </div>
                  </div>

                  {/* Additional notes / wishes */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-1.5">
                      Komentāri, vēlmes vai papildu pakalpojumi
                    </label>
                    <textarea
                      name="comments"
                      value={formData.comments}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Dekorāciju vēlmes, baloni, meistarklases vai īpaši lūgumi..."
                      className="w-full bg-white rounded-xl border border-brand-border px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-lilac/40 focus:border-brand-lilac transition-all resize-none"
                    />
                  </div>

                  {/* Goda Gimene Checkbox */}
                  <div className="p-3.5 bg-brand-lilac-badge/70 rounded-2xl border border-brand-lilac-border/80 flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="hasGodaKarte"
                      name="hasGodaKarte"
                      checked={formData.hasGodaKarte}
                      onChange={handleInputChange}
                      className="mt-0.5 w-4 h-4 rounded text-brand-dark focus:ring-brand-lilac/40 border-brand-border cursor-pointer"
                    />
                    <label htmlFor="hasGodaKarte" className="text-xs text-brand-dark cursor-pointer font-medium leading-relaxed">
                      Uzrādīšu derīgu <strong>Latvijas Goda ģimenes karti (3+)</strong> (-15% atlaide telpu nomai)
                    </label>
                  </div>

                  {/* Advance Invoice Notice */}
                  <div className="flex items-start gap-2.5 bg-brand-blush p-3.5 rounded-2xl border border-brand-border text-xs text-brand-dark/80">
                    <Info className="w-4 h-4 text-brand-lilac shrink-0 mt-0.5" strokeWidth={1.6} />
                    <span>
                      Pēc pieteikuma nosūtīšanas mēs ar Jums sazināsimies un nosūtīsim <strong>avansa rēķinu (50 €)</strong> datuma drošai nostiprināšanai.
                    </span>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-primary hover:bg-brand-primary-hover text-white font-medium py-4 rounded-full text-xs uppercase tracking-[0.14em] shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-70"
                  >
                    <Send className="w-4 h-4 text-white" strokeWidth={1.6} />
                    <span>{isSubmitting ? 'Nosūta pieteikumu...' : 'Nosūtīt Rezervācijas Pieteikumu'}</span>
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Time blocks, Inclusions, and Support Contacts (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Standard Time Blocks Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-brand-border shadow-sm space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-lilac-badge text-brand-dark flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-brand-lilac-medium" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-brand-dark font-sans">
                    Standarta Ballīšu Laiki
                  </h3>
                  <p className="text-[11px] text-brand-dark/60 font-medium">
                    Saskaņoti un ērti laika bloki
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-brand-lilac-soft/60 border border-brand-lilac-border/70 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-bold text-brand-dark block">
                      Rīta Bloks (Brīvdienās)
                    </span>
                    <span className="text-base font-bold text-brand-dark font-sans">
                      11:00 - 14:00
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-brand-dark border border-brand-lilac-border">
                    3 stundas
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-brand-lilac-soft/60 border border-brand-lilac-border/70 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-bold text-brand-dark block">
                      Pēcpusdienas Bloks (Brīvdienās)
                    </span>
                    <span className="text-base font-bold text-brand-dark font-sans">
                      16:00 - 19:00
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-brand-dark border border-brand-lilac-border">
                    3 stundas
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-brand-lilac-soft/60 border border-brand-lilac-border/70">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-brand-dark block mb-0.5">
                    Darba dienas (Pr - Ce)
                  </span>
                  <p className="text-xs text-brand-dark/80">
                    Elastīgs laika sadalījums pēc Jūsu vēlmēm meistarklasēm vai vakara svinībām.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-brand-border text-xs text-brand-dark/70 space-y-1">
                <p>• +30 min pirms pasākuma mierīgai sagatavošanai</p>
                <p>• +20 min pēc pasākuma mierīgai lietu salikšanai</p>
              </div>
            </div>

            {/* How reservation works (3 Steps) */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-brand-border shadow-sm space-y-4">
              <h3 className="font-bold text-base text-brand-dark font-sans flex items-center gap-2">
                <CalendarCheck2 className="w-4 h-4 text-brand-lilac-medium" />
                <span>Kā notiek rezervācija?</span>
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm text-brand-dark/80">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand-lilac-badge text-brand-dark flex items-center justify-center font-bold text-xs shrink-0 border border-brand-lilac-border mt-0.5">
                    1
                  </span>
                  <p className="leading-relaxed">
                    Aizpildiet tiešsaistes pieteikuma formu ar vēlamo datumu un laiku.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand-lilac-badge text-brand-dark flex items-center justify-center font-bold text-xs shrink-0 border border-brand-lilac-border mt-0.5">
                    2
                  </span>
                  <p className="leading-relaxed">
                    Mēs ar Jums sazināmies, lai apstiprinātu pieejamību un saskaņotu detaļas.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand-lilac-badge text-brand-dark flex items-center justify-center font-bold text-xs shrink-0 border border-brand-lilac-border mt-0.5">
                    3
                  </span>
                  <p className="leading-relaxed">
                    Nosūtām <strong>avansa rēķinu (50 €)</strong>. Pēc apmaksas datums ir droši nostiprināts Jums!
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="bg-brand-lilac-soft/60 border border-brand-lilac-border rounded-3xl p-6 sm:p-7 space-y-4 shadow-xs">
              <h3 className="font-bold text-base text-brand-dark font-sans">
                Vēlaties rezervēt pa tālruni?
              </h3>
              <p className="text-xs sm:text-sm text-brand-dark/75 leading-relaxed">
                Mēs ar prieku atbildēsim uz visiem jautājumiem un pierakstīsim Jūsu ballīti arī telefoniski vai WhatsApp:
              </p>
              
              <div className="space-y-2.5 pt-1 text-xs sm:text-sm font-semibold">
                <a
                  href="tel:+37120205440"
                  className="flex items-center gap-2.5 text-brand-dark hover:text-brand-lilac-medium transition-colors p-2.5 rounded-xl bg-white border border-brand-lilac-border/80 shadow-2xs"
                >
                  <Phone className="w-4 h-4 text-brand-lilac-medium shrink-0" />
                  <span>+371 20205440</span>
                </a>

                <a
                  href="mailto:info@putukrejums.lv"
                  className="flex items-center gap-2.5 text-brand-dark hover:text-brand-lilac-medium transition-colors p-2.5 rounded-xl bg-white border border-brand-lilac-border/80 shadow-2xs"
                >
                  <Mail className="w-4 h-4 text-brand-lilac-medium shrink-0" />
                  <span>info@putukrejums.lv</span>
                </a>

                <div className="flex items-center gap-2.5 text-brand-dark/80 p-2.5 rounded-xl bg-white border border-brand-lilac-border/80 shadow-2xs font-normal">
                  <MapPin className="w-4 h-4 text-brand-lilac-medium shrink-0" />
                  <span>Rīgas iela 2A, Piņķi (Mārupes novads)</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
