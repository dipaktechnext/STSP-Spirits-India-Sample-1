import React from 'react';
import { Wine, ShieldAlert, Award, Instagram, Linkedin, Twitter, Facebook, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenAgeGate?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAgeGate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050608] border-t border-[#C99742]/20 text-[#A89F91] relative overflow-hidden">
      
      {/* Responsible Drinking Banner */}
      <div className="bg-[#0D0F16] border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs">
          <div className="flex items-center gap-2 text-[#C99742]">
            <ShieldAlert className="w-4 h-4 text-[#C99742]" />
            <span className="font-semibold uppercase tracking-wider text-[11px]">Responsible Drinking Notice</span>
          </div>
          <p className="text-[11px] text-[#8C8476]">
            Please enjoy STSP Spirits responsibly. Consumption of liquor is injurious to health. Not intended for individuals below legal drinking age. Do not drink and drive.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C99742] bg-[#12141F] text-[#E8C170] shadow-lg shadow-[#C99742]/20">
                <Wine className="w-5 h-5 text-[#C99742]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-[0.25em] text-[#F8F5EE]">
                  STSP SPIRITS
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#C99742] -mt-1 font-semibold">
                  Distillers & Blenders
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#91897C] max-w-sm leading-relaxed font-sans-clean font-light">
              Crafted in the pristine foothills of India, honoring generations of bespoke copper-pot distillation, French oak barrel aging, and rare botanical infusions.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                aria-label="STSP on Instagram"
                className="w-8 h-8 rounded-lg border border-white/10 bg-[#0F111A] flex items-center justify-center text-[#A89F91] hover:text-[#E8C170] hover:border-[#C99742]/40 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#linkedin"
                aria-label="STSP on LinkedIn"
                className="w-8 h-8 rounded-lg border border-white/10 bg-[#0F111A] flex items-center justify-center text-[#A89F91] hover:text-[#E8C170] hover:border-[#C99742]/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#twitter"
                aria-label="STSP on X"
                className="w-8 h-8 rounded-lg border border-white/10 bg-[#0F111A] flex items-center justify-center text-[#A89F91] hover:text-[#E8C170] hover:border-[#C99742]/40 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                aria-label="STSP on Facebook"
                className="w-8 h-8 rounded-lg border border-white/10 bg-[#0F111A] flex items-center justify-center text-[#A89F91] hover:text-[#E8C170] hover:border-[#C99742]/40 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-[#F3E2B8] mb-4">
              Expressions
            </h4>
            <ul className="space-y-2.5 text-xs text-[#8A8174]">
              <li><a href="#portfolio" className="hover:text-[#E8C170] transition-colors">Royal Reserve Single Malt</a></li>
              <li><a href="#portfolio" className="hover:text-[#E8C170] transition-colors">Maharaja Gold Heritage Blend</a></li>
              <li><a href="#portfolio" className="hover:text-[#E8C170] transition-colors">Vedic Botanical London Dry Gin</a></li>
              <li><a href="#portfolio" className="hover:text-[#E8C170] transition-colors">Imperial Velvet Triple Distilled Vodka</a></li>
              <li><a href="#portfolio" className="hover:text-[#E8C170] transition-colors">Grand Solera Indian Rum</a></li>
              <li><a href="#portfolio" className="hover:text-[#E8C170] transition-colors">Dynasty Oak 21-Year Cask</a></li>
            </ul>
          </div>

          {/* Experience */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-[#F3E2B8] mb-4">
              Private Cellars
            </h4>
            <ul className="space-y-2.5 text-xs text-[#8A8174]">
              <li><a href="#heritage" className="hover:text-[#E8C170] transition-colors">Copper Pot Still Craft</a></li>
              <li><a href="#cask" className="hover:text-[#E8C170] transition-colors">Private Cask Program</a></li>
              <li><a href="#tasting" className="hover:text-[#E8C170] transition-colors">Interactive Tasting Studio</a></li>
              <li><a href="#locations" className="hover:text-[#E8C170] transition-colors">Curated Locations</a></li>
              <li><a href="#contact" className="hover:text-[#E8C170] transition-colors">Concierge Inquiries</a></li>
            </ul>
          </div>

          {/* Legal & Governance */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-[#F3E2B8] mb-4">
              Governance
            </h4>
            <ul className="space-y-2.5 text-xs text-[#8A8174]">
              <li><span className="hover:text-[#E8C170] cursor-pointer transition-colors" onClick={onOpenAgeGate}>Verify Legal Age</span></li>
              <li><a href="#privacy" className="hover:text-[#E8C170] transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-[#E8C170] transition-colors">Terms of Experience</a></li>
              <li><a href="#fssai" className="hover:text-[#E8C170] transition-colors">FSSAI & Regulatory Licenses</a></li>
              <li><a href="#sustainability" className="hover:text-[#E8C170] transition-colors">Zero-Waste Distillation</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#736B5E]">
          <p>© {new Date().getFullYear()} STSP Spirits & Distilleries Private Limited. All Rights Reserved.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-[#C99742] hover:text-[#F3E2B8] transition-colors cursor-pointer text-xs uppercase tracking-wider font-semibold"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
