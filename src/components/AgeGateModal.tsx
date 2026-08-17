import React, { useState, useEffect } from 'react';
import { ShieldCheck, AlertCircle, Sparkles, Wine } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AgeGateProps {
  onVerified?: () => void;
}

export const AgeGateModal: React.FC<AgeGateProps> = ({ onVerified }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasDeclined, setHasDeclined] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem('stsp_age_verified');
    if (!verified) {
      setIsOpen(true);
    }
  }, []);

  const handleConfirmAge = () => {
    localStorage.setItem('stsp_age_verified', 'true');
    setIsOpen(false);
    if (onVerified) onVerified();
  };

  const handleDecline = () => {
    setHasDeclined(true);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        id="age-verification-gate"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050608]/90 backdrop-blur-xl"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#C99742]/30 bg-[#0E1015] p-8 md:p-10 shadow-2xl shadow-black/90"
        >
          {/* Subtle gold halo behind */}
          <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-[#C99742]/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-[#B8673E]/15 blur-3xl pointer-events-none" />

          <div className="relative text-center">
            {/* Crest Emblem */}
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#C99742]/40 bg-[#151821] text-[#E8C170] shadow-lg shadow-[#C99742]/10">
              <Wine className="h-8 w-8 text-[#C99742]" />
            </div>

            <p className="text-xs uppercase tracking-[0.28em] text-[#C99742] font-semibold mb-2">
              Heritage • Craft • Character
            </p>

            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-wider text-[#F7F3EB] mb-3">
              STSP SPIRITS INDIA
            </h2>

            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto mb-6" />

            {!hasDeclined ? (
              <>
                <p className="text-[#BFB7A8] text-sm md:text-base leading-relaxed mb-6 font-sans-clean">
                  You must be of legal drinking age in your country or state of residence to enter the world of STSP Spirits.
                </p>

                <div className="rounded-xl border border-[#C99742]/20 bg-[#14171F]/80 p-4 mb-8 text-xs text-[#A19889] text-left space-y-1.5">
                  <div className="flex items-center gap-2 text-[#E8C170] font-medium">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Legal Age Requirement</span>
                  </div>
                  <p>In India, legal drinking age varies by state (18 to 25 years). By entering, you confirm you meet the required minimum legal age.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    id="age-gate-confirm-btn"
                    onClick={handleConfirmAge}
                    className="flex-1 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C99742] via-[#DDAF58] to-[#B8782E] text-[#0A0B0E] font-medium tracking-wide text-sm uppercase shadow-lg shadow-[#C99742]/20 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    I Am Of Legal Drinking Age
                  </button>

                  <button
                    id="age-gate-decline-btn"
                    onClick={handleDecline}
                    className="px-6 py-3.5 rounded-xl border border-white/10 text-[#A19889] hover:text-[#E6E1D8] hover:border-white/20 text-sm tracking-wide transition-all cursor-pointer"
                  >
                    I Am Under Age
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-4 py-4">
                <div className="flex justify-center text-amber-500">
                  <AlertCircle className="h-10 w-10" />
                </div>
                <h3 className="font-display text-lg text-[#F7F3EB]">Access Restricted</h3>
                <p className="text-sm text-[#BFB7A8] leading-relaxed">
                  You must be of legal drinking age to access this website. Please visit us once you meet the legal drinking age in your jurisdiction.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setHasDeclined(false)}
                    className="text-xs text-[#C99742] hover:underline"
                  >
                    Return to age verification
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-white/5 text-[11px] text-[#787063]">
              <p>Please drink responsibly • Alcohol consumption is injurious to health</p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
