import React, { useState } from 'react';
import { Sparkles, Wine, Droplets, Compass, Eye, Flame, Award, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SPIRITS_COLLECTION } from '../data/spirits';
import { SpiritProduct } from '../types';

export const TastingExperience: React.FC = () => {
  const [selectedSpiritId, setSelectedSpiritId] = useState<string>(SPIRITS_COLLECTION[0].id);
  const [activeNoteStage, setActiveNoteStage] = useState<'aroma' | 'palate' | 'finish'>('aroma');

  const activeSpirit = SPIRITS_COLLECTION.find(s => s.id === selectedSpiritId) || SPIRITS_COLLECTION[0];

  const tastingStages = [
    { id: 'aroma', label: '1. Aroma (Nose)', subtitle: 'The Initial Bouquet', noteData: activeSpirit.tastingNotes.aroma },
    { id: 'palate', label: '2. Palate (Taste)', subtitle: 'Texture & Flavor', noteData: activeSpirit.tastingNotes.palate },
    { id: 'finish', label: '3. Finish (Savor)', subtitle: 'Lingering Resonance', noteData: activeSpirit.tastingNotes.finish },
  ];

  return (
    <section id="tasting" className="relative py-28 bg-[#08090C] border-t border-[#C99742]/10 overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-[#C99742]/6 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#B8673E]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99742]/30 bg-[#12141D] text-[#E8C170] text-xs uppercase tracking-[0.25em] font-semibold mb-4">
            <Wine className="w-3.5 h-3.5 text-[#C99742]" />
            <span>Interactive Sensory Profile</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wider text-[#F8F5EE] mb-4">
            The STSP <span className="gold-gradient-text">Tasting Room</span>
          </h2>

          <p className="text-[#BFB7A8] text-base sm:text-lg max-w-2xl mx-auto font-sans-clean font-light leading-relaxed">
            Experience the multi-layered symphony of aromas, texture, and finish shaped by the Indian sun, alpine runoff, and charred oak.
          </p>

          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto mt-6" />
        </div>

        {/* Spirit Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {SPIRITS_COLLECTION.map((spirit) => (
            <button
              key={spirit.id}
              onClick={() => setSelectedSpiritId(spirit.id)}
              className={`px-5 py-3 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                selectedSpiritId === spirit.id
                  ? 'border border-[#C99742] bg-[#1A1D2B] text-[#F3E2B8] shadow-lg shadow-[#C99742]/15 scale-105'
                  : 'border border-white/10 bg-[#0E1017] text-[#8C8476] hover:text-[#C7C0B2] hover:border-[#C99742]/40'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: spirit.hexColor }}
              />
              <span>{spirit.name}</span>
            </button>
          ))}
        </div>

        {/* Main Interactive Tasting Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-[#C99742]/30 bg-[#0D0F16]/95 backdrop-blur-md p-6 sm:p-10 lg:p-12 shadow-2xl shadow-black">
          
          {/* Left Column: Visual Bottle & Color Inspection */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl border border-[#C99742]/15 bg-[#12151F]">
            <div className="relative w-full h-72 sm:h-80 flex items-center justify-center">
              <img
                src={activeSpirit.imageUrl}
                alt={activeSpirit.name}
                className="h-full object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] transform transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div
                className="absolute inset-0 opacity-20 blur-2xl pointer-events-none"
                style={{ backgroundColor: activeSpirit.hexColor }}
              />
            </div>

            <div className="w-full mt-4 p-3.5 rounded-xl border border-white/5 bg-[#0A0C12] text-center">
              <span className="text-[10px] uppercase tracking-wider text-[#8A8174] block mb-1">
                Visual Hue
              </span>
              <p className="text-xs font-semibold text-[#E6E1D8]">{activeSpirit.colorName}</p>
            </div>
          </div>

          {/* Center & Right Column: Interactive Tasting Notes & Flavor Radar */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Header info */}
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C99742] font-semibold block mb-1">
                {activeSpirit.origin} • {activeSpirit.abv}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F5EE] mb-2">
                {activeSpirit.name}
              </h3>
              <p className="font-serif-lux italic text-base sm:text-lg text-[#E8C170]">
                {activeSpirit.tagline}
              </p>
            </div>

            {/* Aroma / Palate / Finish Interactive Selector */}
            <div className="space-y-4">
              <div className="flex border-b border-white/10 space-x-4 sm:space-x-8">
                {tastingStages.map((stage) => (
                  <button
                    key={stage.id}
                    onClick={() => setActiveNoteStage(stage.id as any)}
                    className={`pb-3 text-xs sm:text-sm uppercase tracking-wider font-semibold relative transition-colors cursor-pointer ${
                      activeNoteStage === stage.id
                        ? 'text-[#E8C170]'
                        : 'text-[#857C6F] hover:text-[#C7C0B2]'
                    }`}
                  >
                    <span>{stage.label}</span>
                    {activeNoteStage === stage.id && (
                      <motion.div
                        layoutId="tastingStageIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C99742]"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Active Stage Note Display */}
              <AnimatePresence mode="wait">
                {(() => {
                  const currentNote = activeSpirit.tastingNotes[activeNoteStage];
                  return (
                    <motion.div
                      key={activeNoteStage + activeSpirit.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                      className="p-5 rounded-2xl border border-[#C99742]/20 bg-[#12151E]"
                    >
                      <h4 className="font-display text-sm sm:text-base font-semibold text-[#F3E2B8] mb-2">
                        {currentNote.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#C7C0B2] leading-relaxed mb-4 font-sans-clean font-light">
                        {currentNote.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {currentNote.notes.map((note, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 rounded-lg border border-[#C99742]/30 bg-[#1A1D2B] text-xs text-[#E8C170] font-medium tracking-wide shadow-sm"
                          >
                            ✦ {note}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>

            {/* Flavor Intensity Spectrum / Gauges */}
            <div className="pt-2">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C99742] font-semibold block mb-4">
                Flavor Intensity Radar
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeSpirit.flavorProfile.map((flavor, fIdx) => (
                  <div key={fIdx} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#D6D0C4] font-medium">{flavor.attribute}</span>
                      <span className="font-mono text-[#E8C170] font-semibold">{flavor.score}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#161822] overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${flavor.score}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: fIdx * 0.08 }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, #9B5B28 0%, ${flavor.color} 100%)`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
