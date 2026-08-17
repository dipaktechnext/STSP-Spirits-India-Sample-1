import React from 'react';
import { Wine, Sparkles, Feather } from 'lucide-react';
import { motion } from 'motion/react';

export const PhilosophySection: React.FC = () => {
  return (
    <section className="relative py-32 bg-[#07080B] border-t border-[#C99742]/15 overflow-hidden text-center">
      {/* Background Central Spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,151,66,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Emblem Crest */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[#C99742]/40 bg-[#12151F] text-[#E8C170] shadow-xl shadow-[#C99742]/10"
        >
          <Wine className="w-8 h-8 text-[#C99742]" />
        </motion.div>

        {/* Section Tag */}
        <p className="text-xs uppercase tracking-[0.3em] text-[#C99742] font-semibold mb-6">
          The STSP Manifesto
        </p>

        {/* Large Iconic Typography Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif-lux italic text-4xl sm:text-6xl md:text-7xl text-[#F9F6F0] tracking-wide leading-tight mb-8"
        >
          “Every Spirit Has a Story.”
        </motion.h2>

        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto mb-10" />

        {/* Refined Brand Philosophy Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 max-w-3xl mx-auto text-[#C2BCB0] font-sans-clean font-light text-base sm:text-lg leading-relaxed"
        >
          <p>
            We do not manufacture spirits for passive consumption. We distill them for the moments of quiet reflection, the shared laughter between lifelong confidants, and the audacious milestones that define a lifetime.
          </p>
          <p className="text-sm sm:text-base text-[#A89F91]">
            Rooted in the timeless soul of India, honed with unyielding modern discipline, and bottled at the pinnacle of character. Every pour is a testament to the sovereign spirit within us all.
          </p>
        </motion.div>

        {/* Master Distiller Signature Stamp */}
        <div className="pt-12 flex flex-col items-center justify-center">
          <div className="text-[#C99742] font-serif-lux italic text-2xl tracking-wider">
            STSP Master Distiller & Cellar Masters
          </div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#7B7264] mt-1">
            Rajasthan & Himalayan Foothills Distilleries
          </span>
        </div>

      </div>
    </section>
  );
};
