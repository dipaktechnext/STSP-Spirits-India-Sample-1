import React, { useState } from 'react';
import { GlassWater, Sparkles, Flame, Check, ChevronRight, Wine } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SIGNATURE_COCKTAILS } from '../data/cocktails';

export const CocktailRituals: React.FC = () => {
  const [activeCocktailId, setActiveCocktailId] = useState(SIGNATURE_COCKTAILS[0].id);
  const activeCocktail = SIGNATURE_COCKTAILS.find(c => c.id === activeCocktailId) || SIGNATURE_COCKTAILS[0];

  return (
    <section className="relative py-28 bg-[#090A0E] border-t border-[#C99742]/10 overflow-hidden">
      {/* Ambience */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-[#C99742]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99742]/30 bg-[#12141D] text-[#E8C170] text-xs uppercase tracking-[0.25em] font-semibold mb-4">
            <GlassWater className="w-3.5 h-3.5 text-[#C99742]" />
            <span>Artisanal Mixology</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wider text-[#F8F5EE] mb-4">
            Signature <span className="gold-gradient-text">Cocktail Rituals</span>
          </h2>

          <p className="text-[#BFB7A8] text-base sm:text-lg max-w-2xl mx-auto font-sans-clean font-light leading-relaxed">
            Elevate your evening with curated mixology recipes designed by master bartenders to honor the distinct botanical and malt profiles of STSP Spirits.
          </p>

          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto mt-6" />
        </div>

        {/* Interactive Cocktail Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {SIGNATURE_COCKTAILS.map((cocktail) => (
            <button
              key={cocktail.id}
              onClick={() => setActiveCocktailId(cocktail.id)}
              className={`px-5 py-3 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-300 cursor-pointer ${
                activeCocktailId === cocktail.id
                  ? 'border border-[#C99742] bg-[#1A1D2B] text-[#F3E2B8] shadow-lg shadow-[#C99742]/15 scale-105'
                  : 'border border-white/10 bg-[#0E1017] text-[#8C8476] hover:text-[#C7C0B2]'
              }`}
            >
              {cocktail.name}
            </button>
          ))}
        </div>

        {/* Active Cocktail Details Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCocktail.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-[#C99742]/30 bg-[#0D0F16]/95 backdrop-blur-md p-6 sm:p-10 lg:p-12 shadow-2xl shadow-black grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left: Recipe & Mixology Specs */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#1C1F2E] border border-[#C99742]/30 text-[10px] uppercase font-semibold text-[#E8C170] tracking-wider">
                    {activeCocktail.category}
                  </span>
                  <span className="text-xs text-[#8C8476]">
                    • Base: {activeCocktail.spiritBase}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F5EE] mb-2">
                  {activeCocktail.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#C7C0B2] font-sans-clean font-light leading-relaxed">
                  {activeCocktail.flavorDescription}
                </p>
              </div>

              {/* Ingredients List */}
              <div className="p-4 rounded-2xl border border-[#C99742]/20 bg-[#12151E]">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C99742] font-semibold block mb-3">
                  Ingredients
                </span>
                <div className="space-y-2">
                  {activeCocktail.ingredients.map((ing, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#E0DBD0]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C99742]" />
                      <span>{ing}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Glassware & Garnish Specs */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl border border-white/5 bg-[#12141C]">
                  <span className="text-[10px] text-[#8C8476] uppercase block">Glassware</span>
                  <span className="text-[#E0DBD0] font-medium">{activeCocktail.glass}</span>
                </div>
                <div className="p-3 rounded-xl border border-white/5 bg-[#12141C]">
                  <span className="text-[10px] text-[#8C8476] uppercase block">Garnish</span>
                  <span className="text-[#E0DBD0] font-medium">{activeCocktail.garnish}</span>
                </div>
              </div>
            </div>

            {/* Right: Method Steps & Ritual Presentation */}
            <div className="lg:col-span-6 space-y-6">
              <div className="p-6 rounded-2xl border border-[#C99742]/20 bg-[#11141E]">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C99742] font-semibold block mb-4">
                  The Master Pour Method
                </span>

                <div className="space-y-4">
                  {activeCocktail.method.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C99742]/40 bg-[#1A1D2B] text-xs font-mono font-bold text-[#E8C170]">
                        {sIdx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-[#C7C0B2] leading-relaxed pt-0.5 font-sans-clean font-light">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#8C8476]">
                  <span>Ice Specification: <strong className="text-[#D6D0C4]">{activeCocktail.iceType}</strong></span>
                  <span className="px-2 py-0.5 rounded bg-[#181B27] text-[#C99742] font-medium">{activeCocktail.difficulty}</span>
                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
