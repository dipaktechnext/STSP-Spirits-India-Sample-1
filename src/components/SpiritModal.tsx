import React, { useState } from 'react';
import { X, Award, Droplet, Sparkles, Compass, Check, Wine, ShieldCheck, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpiritProduct } from '../types';

interface SpiritModalProps {
  spirit: SpiritProduct | null;
  onClose: () => void;
  onInquire: (spiritName: string) => void;
}

export const SpiritModal: React.FC<SpiritModalProps> = ({ spirit, onClose, onInquire }) => {
  const [activeTab, setActiveTab] = useState<'notes' | 'specs' | 'serve'>('notes');

  if (!spirit) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#C99742]/40 bg-[#0D0F15] text-[#E6E1D8] shadow-2xl shadow-black p-6 sm:p-8 md:p-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full border border-white/10 bg-[#161822] text-[#A69E90] hover:text-white hover:border-[#C99742] transition-colors z-20 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left: Product Bottle & Highlights */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative w-full rounded-xl overflow-hidden border border-[#C99742]/30 bg-[#141722] p-4 group">
                <img
                  src={spirit.imageUrl}
                  alt={spirit.name}
                  className="w-full h-80 sm:h-96 object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Glow behind bottle */}
                <div
                  className="absolute inset-0 opacity-20 blur-2xl pointer-events-none rounded-xl"
                  style={{ backgroundColor: spirit.hexColor }}
                />

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B0D13]/85 backdrop-blur-md border border-[#C99742]/30 text-[10px] uppercase font-semibold text-[#E8C170] tracking-wider">
                  {spirit.badge}
                </div>
              </div>

              {/* Color note pill */}
              <div className="w-full mt-4 p-3 rounded-xl border border-[#C99742]/15 bg-[#12151E] text-xs">
                <span className="text-[#8F8678] uppercase tracking-wider text-[10px] block mb-0.5">Color & Hue</span>
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full border border-white/20"
                    style={{ backgroundColor: spirit.hexColor }}
                  />
                  <span className="text-[#E0DBD0] font-medium">{spirit.colorName}</span>
                </div>
              </div>
            </div>

            {/* Right: Detailed Story, Tasting Notes & Specs */}
            <div className="md:col-span-7 flex flex-col space-y-6">
              
              <div>
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#C99742] font-semibold block mb-1">
                  {spirit.origin}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F3EB] mb-2">
                  {spirit.name}
                </h3>
                <p className="font-serif-lux italic text-base sm:text-lg text-[#E8C170] mb-3">
                  {spirit.tagline}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#A89F91]">
                  <span className="px-2.5 py-1 rounded-md bg-[#1B1E2B] border border-[#C99742]/30 text-[#F3E2B8] font-mono font-semibold">
                    {spirit.abv}
                  </span>
                  <span>•</span>
                  <span>{spirit.volume}</span>
                  <span>•</span>
                  <span>{spirit.caskType}</span>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex border-b border-white/10 space-x-6 text-xs uppercase tracking-wider font-medium">
                {[
                  { id: 'notes', label: 'Tasting Notes' },
                  { id: 'specs', label: 'Craft Specs' },
                  { id: 'serve', label: 'Signature Serve' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`pb-3 transition-colors relative cursor-pointer ${
                      activeTab === tab.id
                        ? 'text-[#E8C170] font-semibold'
                        : 'text-[#8E8678] hover:text-[#C7C0B2]'
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="modalTabIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C99742]"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab 1: Tasting Notes */}
              {activeTab === 'notes' && (
                <div className="space-y-4">
                  {/* Aroma */}
                  <div className="p-3.5 rounded-xl border border-[#C99742]/15 bg-[#12151E]">
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-[#E8C170]">
                        {spirit.tastingNotes.aroma.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#C7C0B2] leading-relaxed mb-2">
                      {spirit.tastingNotes.aroma.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {spirit.tastingNotes.aroma.notes.map((n, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-[#1B1F2D] text-[10px] text-[#D8D2C5]">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Palate */}
                  <div className="p-3.5 rounded-xl border border-[#C99742]/15 bg-[#12151E]">
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-[#E8C170]">
                        {spirit.tastingNotes.palate.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#C7C0B2] leading-relaxed mb-2">
                      {spirit.tastingNotes.palate.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {spirit.tastingNotes.palate.notes.map((n, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-[#1B1F2D] text-[10px] text-[#D8D2C5]">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Finish */}
                  <div className="p-3.5 rounded-xl border border-[#C99742]/15 bg-[#12151E]">
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-[#E8C170]">
                        {spirit.tastingNotes.finish.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#C7C0B2] leading-relaxed mb-2">
                      {spirit.tastingNotes.finish.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {spirit.tastingNotes.finish.notes.map((n, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-[#1B1F2D] text-[10px] text-[#D8D2C5]">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Craft Specs */}
              {activeTab === 'specs' && (
                <div className="space-y-4">
                  <p className="text-xs text-[#B5ADA0] leading-relaxed">
                    {spirit.longStory}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {spirit.specs.map((s, idx) => (
                      <div key={idx} className="p-3 rounded-lg border border-white/5 bg-[#12141D]">
                        <span className="text-[10px] uppercase tracking-wider text-[#8A8174] block">
                          {s.label}
                        </span>
                        <span className="text-xs font-semibold text-[#E5E0D6] mt-0.5 block">
                          {s.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Awards List */}
                  <div className="pt-2">
                    <span className="text-[10px] uppercase tracking-wider text-[#C99742] font-semibold block mb-2">
                      Recognitions & Medals
                    </span>
                    <div className="space-y-1.5">
                      {spirit.awards.map((award, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#D1C9BC]">
                          <Award className="w-3.5 h-3.5 text-[#C99742] shrink-0" />
                          <span>{award}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Signature Serve */}
              {activeTab === 'serve' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-[#C99742]/20 bg-[#141722]">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C99742] font-semibold block mb-1">
                      Master Distiller Recommendation
                    </span>
                    <h4 className="font-display text-lg font-bold text-[#F3E2B8] mb-2">
                      {spirit.signatureServe.name}
                    </h4>
                    <p className="text-xs text-[#C7C0B2] leading-relaxed mb-3">
                      {spirit.signatureServe.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/5 text-xs">
                      <div>
                        <span className="text-[10px] text-[#8C8375] uppercase block">Glassware</span>
                        <span className="text-[#E0DBD0] font-medium">{spirit.signatureServe.glass}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#8C8375] uppercase block">Recommended Garnish</span>
                        <span className="text-[#E0DBD0] font-medium">{spirit.signatureServe.garnish}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    onInquire(spirit.name);
                    onClose();
                  }}
                  className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-[#C99742] via-[#E1B867] to-[#B8782E] text-[#08090C] font-semibold uppercase tracking-wider text-xs shadow-lg shadow-[#C99742]/20 hover:brightness-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Inquire Private Allocation</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl border border-white/10 text-xs uppercase tracking-wider text-[#A39A8B] hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
