import React, { useState } from 'react';
import { ArrowRight, Sparkles, Filter, Award, ChevronRight, Droplet, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SPIRITS_COLLECTION } from '../data/spirits';
import { SpiritProduct } from '../types';
import { SpiritModal } from './SpiritModal';

interface SpiritsShowcaseProps {
  onInquireSpirit: (spiritName: string) => void;
}

export const SpiritsShowcase: React.FC<SpiritsShowcaseProps> = ({ onInquireSpirit }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeSpiritForModal, setActiveSpiritForModal] = useState<SpiritProduct | null>(null);

  const categories = [
    { id: 'all', label: 'All Expressions' },
    { id: 'single-malt', label: 'Single Malt' },
    { id: 'peated', label: 'Peated Reserve' },
    { id: 'cask-finish', label: 'Cask Strength' },
    { id: 'botanical', label: 'Botanical Spirits' },
  ];

  const filteredSpirits = selectedCategory === 'all'
    ? SPIRITS_COLLECTION
    : SPIRITS_COLLECTION.filter(s => s.collection === selectedCategory);

  return (
    <section id="spirits" className="relative py-28 bg-[#08090C] border-t border-[#C99742]/10 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#C99742]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#B8673E]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99742]/30 bg-[#12141D] text-[#E8C170] text-xs uppercase tracking-[0.25em] font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C99742]" />
            <span>The STSP Portfolio</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wider text-[#F8F5EE] mb-4">
            Our Sovereign <span className="gold-gradient-text">Spirits</span>
          </h2>

          <p className="text-[#BFB7A8] text-base sm:text-lg max-w-2xl mx-auto font-sans-clean font-light leading-relaxed">
            Distilled from Indian heritage six-row grain and rare botanicals, double-distilled in copper, and shaped by tropical maturation.
          </p>

          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto mt-6" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`filter-btn-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#C99742] to-[#B8782E] text-[#0A0B0E] font-semibold shadow-lg shadow-[#C99742]/20 scale-105'
                  : 'border border-[#C99742]/20 bg-[#11131B] text-[#A69E90] hover:text-[#E8C170] hover:border-[#C99742]/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredSpirits.map((spirit, index) => (
            <motion.div
              key={spirit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#C99742]/20 bg-[#0F1118]/80 backdrop-blur-sm p-6 hover:border-[#C99742]/60 hover:bg-[#141722] hover:shadow-2xl hover:shadow-[#C99742]/10 transition-all duration-500 overflow-hidden"
            >
              {/* Card Ambient Glow on Hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-700 pointer-events-none rounded-2xl blur-xl"
                style={{ backgroundColor: spirit.hexColor }}
              />

              <div>
                {/* Top Badge & ABV */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-[#1A1D2A] border border-[#C99742]/30 text-[10px] uppercase font-semibold text-[#E8C170] tracking-wider">
                    {spirit.badge}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#C99742]">
                    {spirit.abv}
                  </span>
                </div>

                {/* Bottle Image with Zoom & Lighting Effect */}
                <div className="relative w-full h-72 mb-6 flex items-center justify-center overflow-hidden rounded-xl bg-[#090A0E]/50 group-hover:bg-[#090A0E]/80 transition-colors">
                  <img
                    id={`bottle-image-${spirit.id}`}
                    src={spirit.imageUrl}
                    alt={spirit.name}
                    className="w-full h-full object-contain transform transition-transform duration-700 ease-out group-hover:scale-110 drop-shadow-[0_12px_24px_rgba(0,0,0,0.9)]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Light Flare on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-transparent to-transparent opacity-60 pointer-events-none" />

                  {/* Quick View Button on Image Hover */}
                  <button
                    onClick={() => setActiveSpiritForModal(spirit)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px] cursor-pointer"
                  >
                    <span className="px-4 py-2 rounded-full bg-[#0E1119]/90 border border-[#C99742] text-[#F3E2B8] text-xs uppercase tracking-wider font-semibold flex items-center gap-2 shadow-xl">
                      <Eye className="w-3.5 h-3.5 text-[#C99742]" />
                      <span>Quick View</span>
                    </span>
                  </button>
                </div>

                {/* Origin / Terroir */}
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C99742] font-semibold block mb-1">
                  {spirit.origin}
                </span>

                {/* Product Name */}
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8F5EE] group-hover:text-[#E8C170] transition-colors mb-2 line-clamp-1">
                  {spirit.name}
                </h3>

                {/* Cask Info */}
                <p className="text-xs text-[#8E8679] mb-3 line-clamp-1 font-mono">
                  {spirit.caskType}
                </p>

                {/* Tasting Description */}
                <p className="text-xs text-[#B8B0A2] font-sans-clean font-light leading-relaxed line-clamp-2 mb-4">
                  {spirit.description}
                </p>

                {/* Tasting Notes Chips Reveal on Hover */}
                <div className="space-y-1.5 mb-6 pt-3 border-t border-white/5">
                  <span className="text-[10px] uppercase tracking-wider text-[#8A8174] block">Aroma Notes</span>
                  <div className="flex flex-wrap gap-1">
                    {spirit.tastingNotes.aroma.notes.slice(0, 3).map((note, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-[#171924] border border-[#C99742]/15 text-[10px] text-[#C4BDB0]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-white/5 flex items-center gap-2">
                <button
                  id={`explore-spirit-btn-${spirit.id}`}
                  onClick={() => setActiveSpiritForModal(spirit)}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-[#C99742]/40 bg-[#141722] hover:bg-[#C99742] hover:text-[#08090C] text-[#E8C170] text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group/btn"
                >
                  <span>Explore</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C99742] group-hover/btn:text-[#08090C] transition-colors" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Spirit Detailed Modal */}
      <SpiritModal
        spirit={activeSpiritForModal}
        onClose={() => setActiveSpiritForModal(null)}
        onInquire={onInquireSpirit}
      />
    </section>
  );
};
