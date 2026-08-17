import React, { useState } from 'react';
import { ChevronDown, Sparkles, Award, Compass, ArrowRight, ShieldCheck, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_HERO_IMAGE } from '../data/spirits';

interface HeroProps {
  onDiscoverClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onDiscoverClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20 pb-16 bg-[#08090C]"
    >
      {/* Background Atmosphere Layers */}
      <div className="absolute inset-0 hero-spotlight pointer-events-none" />
      
      {/* Ambient glowing orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-[#C99742]/12 via-[#B8673E]/8 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 left-1/4 w-[400px] h-[300px] bg-[#C99742]/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-[#B8673E]/8 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle Luxury Pattern / Grid Gridlines */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#C99742_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[calc(100vh-140px)]">
          
          {/* Left Column: Typography & Brand Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left pt-6 lg:pt-0">
            
            {/* Indian Craftsmanship Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C99742]/30 bg-[#141620]/90 backdrop-blur-md self-center lg:self-start mb-6 shadow-md shadow-[#C99742]/5"
            >
              <span className="flex h-2 w-2 rounded-full bg-[#C99742] animate-pulse" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#E8C170] font-semibold">
                Sovereign Indian Single Malt & Fine Spirits
              </span>
            </motion.div>

            {/* Main Brand Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-wider leading-[1.08] text-[#F9F6F0] mb-4"
            >
              STSP SPIRITS <br />
              <span className="gold-gradient-text tracking-[0.14em]">INDIA</span>
            </motion.h1>

            {/* Supporting Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-lux italic text-2xl sm:text-3xl text-[#E8C170] mb-6 font-normal tracking-wide"
            >
              “Crafted in India. Defined by Character.”
            </motion.p>

            {/* Brand Manifesto Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#C2BCB0] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans-clean font-light mb-8"
            >
              Born from sun-nourished six-row Indian barley, purified by pristine Himalayan runoff, and matured in dynamic tropical oak casks. An unapologetic expression of Indian depth, artisanal coppersmithing, and modern luxury.
            </motion.p>

            {/* CTA Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-5"
            >
              <button
                id="hero-cta-discover"
                onClick={() => scrollToSection('spirits')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#C99742] via-[#E1B867] to-[#B8782E] text-[#08090C] font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] shadow-xl shadow-[#C99742]/25 hover:shadow-2xl hover:shadow-[#C99742]/40 hover:brightness-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>Discover Our Spirits</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-cta-craft"
                onClick={() => scrollToSection('craft')}
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-[#C99742]/40 bg-[#12141C]/60 hover:bg-[#1C1F2C] hover:border-[#C99742] text-[#E8C170] font-medium text-xs sm:text-sm uppercase tracking-[0.18em] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>The Alchemy & Craft</span>
              </button>
            </motion.div>

            {/* Highlights Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="grid grid-cols-3 gap-4 pt-10 mt-10 border-t border-[#C99742]/15 text-left max-w-xl mx-auto lg:mx-0"
            >
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-[#F3E2B8]">100%</p>
                <p className="text-[11px] uppercase tracking-wider text-[#A39A8B]">Indian Six-Row Malt</p>
              </div>
              <div className="border-l border-[#C99742]/15 pl-4">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#F3E2B8]">12%+</p>
                <p className="text-[11px] uppercase tracking-wider text-[#A39A8B]">Angel’s Share Intensity</p>
              </div>
              <div className="border-l border-[#C99742]/15 pl-4">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#F3E2B8]">Non-Chill</p>
                <p className="text-[11px] uppercase tracking-wider text-[#A39A8B]">Filtered Natural Color</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Cinematic Product Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative w-full max-w-md lg:max-w-none flex items-center justify-center group"
            >
              {/* Backlight Halo & Liquid Gold Reflection */}
              <div className="absolute inset-0 -m-6 rounded-3xl bg-gradient-to-t from-[#C99742]/20 via-[#B8673E]/10 to-transparent blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Pedestal Shadow */}
              <div className="absolute -bottom-6 w-3/4 h-8 bg-black/80 rounded-full blur-xl pointer-events-none" />

              {/* Hero Image Container with luxury border and reflections */}
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#C99742]/30 bg-[#0E1017] shadow-2xl shadow-black">
                <img
                  id="hero-whisky-bottle-img"
                  src={BRAND_HERO_IMAGE}
                  alt="STSP Spirits India - Flagship Reserve Single Malt Whisky"
                  className="w-full h-auto object-cover transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle glass reflection overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#08090C]/60 via-transparent to-[#F9E7BA]/10 pointer-events-none" />

                {/* Floating Tasting Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#0B0D13]/85 backdrop-blur-md border border-[#C99742]/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C99742] font-semibold block">
                      Limited Batch Release
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-semibold text-[#F7F3EB]">
                      STSP Royal Reserve Single Malt
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-[#C99742]/20 border border-[#C99742]/40 text-[#E8C170] text-xs font-semibold font-mono">
                    46.0% ABV
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer text-[#A39A8B] hover:text-[#E8C170] transition-colors"
        onClick={() => scrollToSection('story')}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-[#C99742]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
