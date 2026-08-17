import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Flame, Droplet, Layers, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CRAFT_PILLARS } from '../data/craft';

export const CraftStorySection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activePillar = CRAFT_PILLARS[activeStepIndex];

  return (
    <section id="craft" className="relative py-28 bg-[#0A0B0F] border-t border-[#C99742]/10 overflow-hidden">
      {/* Ambient Lighting */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-[#C99742]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-[#B8673E]/6 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99742]/30 bg-[#12141D] text-[#E8C170] text-xs uppercase tracking-[0.25em] font-semibold mb-4">
            <Flame className="w-3.5 h-3.5 text-[#C99742]" />
            <span>Master Distillation Pillars</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wider text-[#F8F5EE] mb-4">
            The STSP <span className="gold-gradient-text">Craft & Alchemy</span>
          </h2>

          <p className="text-[#BFB7A8] text-base sm:text-lg max-w-2xl mx-auto font-sans-clean font-light leading-relaxed">
            From the fertile soils of northern India to the final hand-sealed decanter, discover the exacting 5-stage alchemy behind STSP Spirits.
          </p>

          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto mt-6" />
        </div>

        {/* Step Navigation Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-12">
          {CRAFT_PILLARS.map((pillar, idx) => (
            <button
              key={pillar.id}
              onClick={() => setActiveStepIndex(idx)}
              className={`p-4 rounded-xl border text-left transition-all duration-300 relative cursor-pointer ${
                activeStepIndex === idx
                  ? 'border-[#C99742] bg-[#161924] shadow-xl shadow-[#C99742]/10 scale-[1.02]'
                  : 'border-white/5 bg-[#0F1118]/80 hover:border-[#C99742]/40 text-[#8F8678]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-xs font-mono font-bold ${activeStepIndex === idx ? 'text-[#E8C170]' : 'text-[#6B6459]'}`}>
                  {pillar.number}
                </span>
                {activeStepIndex === idx && (
                  <span className="w-2 h-2 rounded-full bg-[#C99742] animate-pulse" />
                )}
              </div>
              <h4 className={`text-xs uppercase tracking-wider font-semibold line-clamp-1 ${
                activeStepIndex === idx ? 'text-[#F5F1E9]' : 'text-[#A39A8B]'
              }`}>
                {pillar.title.split('&')[0]}
              </h4>
            </button>
          ))}
        </div>

        {/* Active Craft Stage Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-[#C99742]/30 bg-[#0E1017]/95 backdrop-blur-md overflow-hidden shadow-2xl shadow-black grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10 lg:p-12 items-center"
          >
            {/* Left: Craft Narrative & Checklist */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1B1F2D] border border-[#C99742]/30 text-xs font-mono font-semibold text-[#E8C170]">
                <span>Stage {activePillar.number}</span>
                <span>•</span>
                <span>{activePillar.subtitle}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#F8F5EE] tracking-wide">
                {activePillar.title}
              </h3>

              <p className="text-sm sm:text-base text-[#C2BCB0] font-sans-clean font-light leading-relaxed">
                {activePillar.description}
              </p>

              {/* Technical Details */}
              <div className="space-y-3 pt-2">
                {activePillar.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141722]/80 border border-white/5">
                    <CheckCircle2 className="w-5 h-5 text-[#C99742] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#D6D0C4]">{detail}</span>
                  </div>
                ))}
              </div>

              {/* Master Distiller Quote / Highlight */}
              <div className="p-4 rounded-xl border border-[#C99742]/30 bg-gradient-to-r from-[#171B26] to-[#12141C] text-xs sm:text-sm text-[#E8C170] font-serif-lux italic leading-relaxed">
                “{activePillar.highlight}”
              </div>

              {/* Next Step Button */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-[#7B7365]">
                  Pillar {activeStepIndex + 1} of {CRAFT_PILLARS.length}
                </span>

                <button
                  onClick={() => setActiveStepIndex((activeStepIndex + 1) % CRAFT_PILLARS.length)}
                  className="px-5 py-2.5 rounded-full border border-[#C99742]/40 bg-[#161924] hover:bg-[#C99742] hover:text-[#08090C] text-[#E8C170] text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer"
                >
                  <span>Next Craft Stage</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Right: Immersive Photography */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-[#C99742]/30 shadow-2xl shadow-black relative group">
                <img
                  src={activePillar.image}
                  alt={activePillar.title}
                  className="w-full h-80 sm:h-96 lg:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-transparent opacity-60 pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-[#0C0E14]/85 backdrop-blur-md border border-[#C99742]/20 text-center">
                  <p className="text-xs font-display text-[#E8C170] font-semibold">STSP Artisanal Standard</p>
                  <p className="text-[10px] text-[#A69E90]">Uncompromising Precision at Every Step</p>
                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
