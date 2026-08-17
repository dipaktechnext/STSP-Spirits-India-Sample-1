import React from 'react';
import { Sparkles, Shield, Flame, Droplets, Globe, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import stillsImg from '../assets/images/stsp_copper_stills_1786962488246.jpg';
import oakCellarImg from '../assets/images/stsp_oak_maturation_1786962505217.jpg';

export const AboutSection: React.FC = () => {
  return (
    <section id="story" className="relative py-28 bg-[#0A0B0E] border-t border-[#C99742]/10 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C99742]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#B8673E]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99742]/30 bg-[#12141D] text-[#E8C170] text-xs uppercase tracking-[0.25em] font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C99742]" />
            <span>Our Heritage & Vision</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wider text-[#F8F5EE] mb-6">
            The STSP Story: Reimagining <br />
            <span className="gold-gradient-text">Indian Distillation Excellence</span>
          </h2>

          <p className="font-serif-lux italic text-xl sm:text-2xl text-[#E8C170] mb-6 font-normal">
            “True luxury is rooted in origin, refined by patience, and elevated by daring craftsmanship.”
          </p>

          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto" />
        </div>

        {/* Two Column Grid with Story & Imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          
          {/* Left Visual Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-[#C99742]/30 shadow-2xl shadow-black group">
              <img
                src={stillsImg}
                alt="STSP Spirits Copper Pot Stills Distillation"
                className="w-full h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-[#0F1118]/90 backdrop-blur-md border border-[#C99742]/20">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C99742] font-semibold block mb-1">
                  Artisanal Coppersmithing
                </span>
                <p className="text-xs text-[#C7C0B2] leading-relaxed">
                  Every batch of STSP spirit is double-distilled in custom hand-beaten copper pot stills, capturing pure floral esters and sweet malt heart.
                </p>
              </div>
            </div>

            {/* Overlapping Secondary Card */}
            <div className="hidden sm:block absolute -bottom-8 -right-8 w-60 rounded-xl overflow-hidden border border-[#C99742]/40 shadow-2xl shadow-black z-20">
              <img
                src={oakCellarImg}
                alt="STSP Maturation Cellar Oak Casks"
                className="w-full h-40 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-3 bg-[#13161F] text-center border-t border-[#C99742]/20">
                <p className="text-[11px] font-display text-[#E8C170] font-semibold">Tropical Oak Aging</p>
                <p className="text-[10px] text-[#A69E90]">12% Angel’s Share Intensity</p>
              </div>
            </div>
          </div>

          {/* Right Narrative Copy */}
          <div className="lg:col-span-6 space-y-6 text-[#C2BCB0] font-sans-clean font-light leading-relaxed">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F3EB] tracking-wide">
              Crafted in India. <br />
              <span className="text-[#C99742]">Uncompromising in Quality.</span>
            </h3>

            <p className="text-base sm:text-lg text-[#DCD6CA]">
              STSP Spirits India was founded with a singular conviction: to create spirits of extraordinary character that honor India’s agricultural richness while standing proudly on the world’s most prestigious stages.
            </p>

            <p className="text-sm sm:text-base">
              For centuries, the world looked to Scotland, Ireland, and Japan for singular expressions of fine whisky. Yet India possesses an extraordinary advantage: a dynamic climate where extreme seasonal shifts compel the spirit to interact fiercely with oak staves, pulling out deep notes of vanilla, toasted coconut, roasted nuts, and dried dates in a fraction of the time.
            </p>

            <p className="text-sm sm:text-base">
              By pairing nutrient-dense six-row barley with pristine Himalayan glacial runoff and bespoke copper pot distillation, our master distillers craft spirits of unmatched texture, depth, and poise.
            </p>

            {/* Pillar List */}
            <div className="pt-4 space-y-3.5">
              {[
                { title: 'Indigenous Heritage Grain', desc: '100% Indian six-row malt harvested from northern sustainable agrarian cooperatives.' },
                { title: 'The Purity of High Altitude Springs', desc: 'Naturally mineralized glacial water originating from high Himalayan aquifers.' },
                { title: 'Zero Chill Filtration & Natural Tone', desc: 'Preserving full lipid chains and deep authentic cask color without artificial coloring.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl border border-[#C99742]/15 bg-[#12151E]/60">
                  <CheckCircle2 className="w-5 h-5 text-[#C99742] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#F0EBE1]">{item.title}</h4>
                    <p className="text-xs text-[#9E9587]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
