import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Sparkles, CheckCircle, ShieldCheck, Clock, Award } from 'lucide-react';
import { motion } from 'motion/react';

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'Private Tasting Reservation',
    message: '',
    cityState: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-28 bg-[#08090D] border-t border-[#C99742]/10 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#C99742]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99742]/30 bg-[#12141D] text-[#E8C170] text-xs uppercase tracking-[0.25em] font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C99742]" />
            <span>Private Concierge</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wider text-[#F8F5EE] mb-4">
            Connect with <span className="gold-gradient-text">STSP Distillers</span>
          </h2>

          <p className="text-[#BFB7A8] text-base sm:text-lg max-w-2xl mx-auto font-sans-clean font-light leading-relaxed">
            Direct your inquiries to our Private Client Concierge for bespoke cask investment, heritage distillery tours, banquet allocations, and private collector vaults.
          </p>

          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contacts & Concierge Guarantees */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-3xl border border-[#C99742]/20 bg-[#0E1017] p-8 shadow-xl">
              <h3 className="font-display text-2xl font-bold text-[#F8F5EE] mb-6">
                Executive Headquarters & Cellars
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C99742]/30 bg-[#141724] text-[#E8C170]">
                    <MapPin className="w-5 h-5 text-[#C99742]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8476] font-semibold block">
                      Distillery Estate
                    </span>
                    <p className="text-sm font-medium text-[#EDE8DE] mt-0.5">
                      STSP Spirits & Distilleries Estate, Foothills of Himachal / Aravalli Valley, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C99742]/30 bg-[#141724] text-[#E8C170]">
                    <Mail className="w-5 h-5 text-[#C99742]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8476] font-semibold block">
                      Private Client Email
                    </span>
                    <p className="text-sm font-medium text-[#EDE8DE] mt-0.5 font-mono">
                      concierge@stspspirits.com
                    </p>
                    <p className="text-xs text-[#8A8174] font-mono">
                      trade-allocations@stspspirits.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C99742]/30 bg-[#141724] text-[#E8C170]">
                    <Phone className="w-5 h-5 text-[#C99742]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8476] font-semibold block">
                      Direct Concierge Line
                    </span>
                    <p className="text-sm font-medium text-[#EDE8DE] mt-0.5 font-mono">
                      +91 (0) 11 4982 7800
                    </p>
                    <p className="text-xs text-[#8A8174]">
                      Mon - Sat, 10:00 AM - 7:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Concierge Perks */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-white/5 bg-[#0E1017]">
                <ShieldCheck className="w-5 h-5 text-[#C99742] mb-2" />
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8F5EE] mb-1">
                  100% Cask Provenance
                </h4>
                <p className="text-[11px] text-[#8C8476] leading-relaxed">
                  Every cask and bottle is registered on our immutable distillery registry.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-white/5 bg-[#0E1017]">
                <Clock className="w-5 h-5 text-[#C99742] mb-2" />
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8F5EE] mb-1">
                  24-Hour Callback
                </h4>
                <p className="text-[11px] text-[#8C8476] leading-relaxed">
                  Our Brand Ambassador responds personally within one business day.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Private Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#C99742]/30 bg-[#0E1017] p-8 sm:p-10 shadow-2xl shadow-black relative overflow-hidden">
              
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full border border-[#C99742] bg-[#141724] text-[#E8C170] shadow-xl shadow-[#C99742]/30">
                    <CheckCircle className="w-8 h-8 text-[#C99742]" />
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F5EE]">
                    Inquiry Received
                  </h3>

                  <p className="text-sm text-[#BFB7A8] max-w-md mx-auto leading-relaxed">
                    Thank you, {formState.fullName}. Your request for <strong className="text-[#E8C170]">{formState.inquiryType}</strong> has been transmitted to our senior ambassador team. We look forward to welcoming you.
                  </p>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        fullName: '',
                        email: '',
                        phone: '',
                        inquiryType: 'Private Tasting Reservation',
                        message: '',
                        cityState: ''
                      });
                    }}
                    className="mt-6 px-6 py-2.5 rounded-xl border border-[#C99742] bg-[#141724] text-xs uppercase tracking-wider font-semibold text-[#E8C170] hover:bg-[#1A1E2E] cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-white/5 pb-4 mb-6">
                    <h3 className="font-display text-2xl font-bold text-[#F8F5EE]">
                      Direct Private Inquiry
                    </h3>
                    <p className="text-xs text-[#9E9587] mt-1">
                      Complete this form for VIP reservations, private barrel allocation, or corporate banquets.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#C99742] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.fullName}
                        onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                        placeholder="e.g. Vikramaditya Singhania"
                        className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#131622] text-xs sm:text-sm text-[#F3E2B8] placeholder-[#6E675B] focus:outline-none focus:border-[#C99742]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#C99742] mb-1.5">
                        Official Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="e.g. v.singhania@domain.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#131622] text-xs sm:text-sm text-[#F3E2B8] placeholder-[#6E675B] focus:outline-none focus:border-[#C99742]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#C99742] mb-1.5">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#131622] text-xs sm:text-sm text-[#F3E2B8] placeholder-[#6E675B] focus:outline-none focus:border-[#C99742]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#C99742] mb-1.5">
                        City & State / Country *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.cityState}
                        onChange={(e) => setFormState({ ...formState, cityState: e.target.value })}
                        placeholder="e.g. Mumbai / Delhi / London"
                        className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#131622] text-xs sm:text-sm text-[#F3E2B8] placeholder-[#6E675B] focus:outline-none focus:border-[#C99742]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#C99742] mb-1.5">
                      Nature of Inquiry *
                    </label>
                    <select
                      value={formState.inquiryType}
                      onChange={(e) => setFormState({ ...formState, inquiryType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#131622] text-xs sm:text-sm text-[#F3E2B8] focus:outline-none focus:border-[#C99742]"
                    >
                      <option value="Private Tasting Reservation">Private Tasting & Cellar Experience</option>
                      <option value="Private Cask Investment & Purchase">Private Cask Program / Barrel Ownership</option>
                      <option value="Luxury Hotel & Hospitality Allocation">Luxury Hospitality & Trade Allocation</option>
                      <option value="International Duty Free & Export">Duty Free & International Distribution</option>
                      <option value="High-Profile Banquet & Corporate Event">High-Profile Banquet & Corporate Gifting</option>
                      <option value="Distillery Visit / Media Inquiry">Distillery Visit & Media Inquiries</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#C99742] mb-1.5">
                      Message & Requirements
                    </label>
                    <textarea
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Please mention preferred dates, party size, specific bottle expressions, or volume requests..."
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#131622] text-xs sm:text-sm text-[#F3E2B8] placeholder-[#6E675B] focus:outline-none focus:border-[#C99742]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl border border-[#C99742] bg-gradient-to-r from-[#C99742] via-[#E8C170] to-[#C99742] text-[#08090C] font-semibold text-xs sm:text-sm uppercase tracking-widest hover:brightness-110 transition-all shadow-xl shadow-[#C99742]/20 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Transmitting to Concierge...</span>
                    ) : (
                      <>
                        <span>Submit Private Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-center text-[#736A5E]">
                    Your information is protected under STSP Spirits client confidentiality policies.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
