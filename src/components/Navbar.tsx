import React, { useState, useEffect } from 'react';
import { Menu, X, Wine, Sparkles, MapPin, Compass, ChevronRight, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenConcierge?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConcierge }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Our Spirits', href: '#spirits' },
    { label: 'Our Story', href: '#story' },
    { label: 'The Craft', href: '#craft' },
    { label: 'Tasting Room', href: '#tasting' },
    { label: 'Heritage', href: '#heritage' },
    { label: 'Where to Find Us', href: '#locations' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        id="main-navigation-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#08090C]/90 backdrop-blur-md border-b border-[#C99742]/20 py-3.5 shadow-2xl shadow-black/80'
            : 'bg-gradient-to-b from-[#08090C]/80 via-[#08090C]/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Emblem */}
            <a
              id="brand-logo-link"
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-[#C99742]/40 bg-[#12141C] text-[#E8C170] shadow-md shadow-[#C99742]/10 group-hover:border-[#C99742] transition-colors">
                <Wine className="w-5 h-5 text-[#C99742] group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 rounded-full bg-[#C99742]/10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="flex flex-col text-left">
                <span className="font-display text-base sm:text-lg font-bold tracking-[0.18em] text-[#F5F1E9] group-hover:text-[#E8C170] transition-colors">
                  STSP SPIRITS
                </span>
                <span className="text-[9px] tracking-[0.35em] uppercase text-[#C99742] font-semibold -mt-0.5">
                  INDIA
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xs uppercase tracking-[0.18em] text-[#C2BCB0] hover:text-[#E8C170] transition-colors duration-200 font-medium relative group py-1"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#C99742] to-[#E8C170] group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>

            {/* Header Right CTA */}
            <div className="hidden sm:flex items-center space-x-4">
              <a
                id="nav-cta-explore-btn"
                href="#spirits"
                onClick={(e) => handleNavClick(e, '#spirits')}
                className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C99742]/50 bg-gradient-to-r from-[#C99742]/20 via-[#1C1F2B] to-[#C99742]/10 text-xs font-semibold uppercase tracking-[0.16em] text-[#E8C170] hover:border-[#C99742] hover:bg-[#C99742]/30 hover:text-white shadow-lg shadow-[#C99742]/10 active:scale-95 transition-all duration-300"
              >
                <span>Explore Collection</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#C99742]" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-[#C99742]/30 bg-[#141620] text-[#E8C170] hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[60px] z-30 bg-[#08090C]/98 backdrop-blur-xl border-b border-[#C99742]/20 lg:hidden px-6 py-8 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-4">
              <div className="pb-4 border-b border-white/5">
                <p className="text-xs uppercase tracking-[0.25em] text-[#C99742] font-semibold mb-1">Navigation</p>
                <p className="text-sm text-[#A89F91]">Artisanal Indian Single Malt & Fine Spirits</p>
              </div>

              <div className="flex flex-col space-y-3 pt-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between py-2 text-base uppercase tracking-[0.14em] text-[#E0DBD0] hover:text-[#E8C170] border-b border-white/5"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-[#C99742]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-8 space-y-4 border-t border-white/10">
              <a
                href="#spirits"
                onClick={(e) => handleNavClick(e, '#spirits')}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#C99742] to-[#B8782E] text-[#0A0B0E] font-semibold uppercase tracking-wider text-xs shadow-lg shadow-[#C99742]/20"
              >
                <span>Discover Our Spirits</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <p className="text-[11px] text-center text-[#787063]">
                STSP Spirits India • Crafted in India. Defined by Character.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
