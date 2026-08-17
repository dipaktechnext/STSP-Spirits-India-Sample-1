import React from 'react';
import { Sparkles, Mountain, Sun, Droplets, Compass, Landmark } from 'lucide-react';
import { motion } from 'motion/react';
import { HERITAGE_CHAPTERS, BRAND_STATS } from '../data/heritage';
import terroirLandscapeImg from '../assets/images/stsp_heritage_terroir_1786962530963.jpg';

export const IndianHeritageSection: React.FC = () => {
  return (
    <section id="heritage" className="relative py-28 bg-[#090A0E] border-t border-[#C99742]/10 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[#C99742]/5 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#B8673E]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99742]/30 bg-[#12141D] text-[#E8C170] text-xs uppercase tracking-[0.25em] font-semibold mb-4">
            <Landmark className="w-3.5 h-3.5 text-[#C99742]" />
            <span>Landscapes, Terroir & Culture</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wider text-[#F8F5EE] mb-4">
            The Indian <span className="gold-gradient-text">Terroir & Soul</span>
          </h2>

          <p className="text-[#BFB7A8] text-base sm:text-lg max-w-2xl mx-auto font-sans-clean font-light leading-relaxed">
            Where majestic Himalayan geography meets the golden plains of northern India, shaping spirits of bold dignity and regal refinement.
          </p>

          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto mt-6" />
        </div>

        {/* Hero Panorama Banner with Editorial Framing */}
        <div className="relative rounded-3xl overflow-hidden border border-[#C99742]/30 shadow-2xl shadow-black mb-16 group">
          <img
            src={terroirLandscapeImg}
            alt="Indian Terroir - Golden Barley Fields & Himalayan Foothills"
            className="w-full h-80 sm:h-[480px] object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-[#08090C]/40 to-transparent" />

          {/* Floating Editorial Quote Overlay */}
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 max-w-3xl">
            <span className="px-3 py-1 rounded-full bg-[#11131B]/90 border border-[#C99742]/40 text-[#E8C170] text-xs uppercase tracking-[0.2em] font-semibold inline-block mb-3">
              The Land of Sun & Snow
            </span>
            <h3 className="font-serif-lux italic text-2xl sm:text-4xl text-[#F9F6F0] leading-snug mb-3">
              “In the heart of northern India, the soil breathes ancient agricultural majesty, and the waters carry the crystalline spirit of the Himalayas.”
            </h3>
            <p className="text-xs sm:text-sm text-[#C7C0B2] font-sans-clean font-light">
              STSP Spirits India • Sustainable agrarian stewardship across northern harvest plains.
            </p>
          </div>
        </div>

        {/* 4 Heritage Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {HERITAGE_CHAPTERS.map((chapter, idx) => (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-2xl border border-[#C99742]/20 bg-[#0E1017]/90 backdrop-blur-sm hover:border-[#C99742]/50 hover:bg-[#131620] transition-all duration-400 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-md bg-[#181C29] border border-[#C99742]/30 text-[10px] uppercase font-semibold text-[#E8C170] tracking-wider">
                    {chapter.badge}
                  </span>
                  <span className="text-xs font-mono text-[#8C8476]">
                    {chapter.location}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8F5EE] mb-3">
                  {chapter.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#C2BCB0] font-sans-clean font-light leading-relaxed mb-6">
                  {chapter.description}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-[#C99742]/15 bg-[#141722] text-xs font-serif-lux italic text-[#E8C170] leading-relaxed">
                “{chapter.quote}”
              </div>
            </motion.div>
          ))}
        </div>

        {/* Heritage Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-2xl border border-[#C99742]/25 bg-[#0C0E14] text-center shadow-xl">
          {BRAND_STATS.map((stat, sIdx) => (
            <div key={sIdx} className="space-y-1">
              <p className="font-display text-2xl sm:text-4xl font-bold text-[#F3E2B8]">
                {stat.value}
              </p>
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#E0DBD0]">
                {stat.label}
              </h4>
              <p className="text-[11px] text-[#8C8476] font-sans-clean">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
