import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AgeGateModal } from './components/AgeGateModal';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CraftStorySection } from './components/CraftStorySection';
import { SpiritsShowcase } from './components/SpiritsShowcase';
import { TastingExperience } from './components/TastingExperience';
import { PhilosophySection } from './components/PhilosophySection';
import { IndianHeritageSection } from './components/IndianHeritageSection';
import { CocktailRituals } from './components/CocktailRituals';
import { WhereToFindUs } from './components/WhereToFindUs';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [showAgeGate, setShowAgeGate] = useState<boolean>(false);

  useEffect(() => {
    const verified = localStorage.getItem('stsp_age_verified');
    if (!verified) {
      setShowAgeGate(true);
    }
  }, []);

  const handleAgeConfirm = () => {
    localStorage.setItem('stsp_age_verified', 'true');
    setShowAgeGate(false);
  };

  const handleAgeReject = () => {
    window.location.href = 'https://www.responsibility.org/';
  };

  const handleInquireSpirit = (spiritName: string) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#07080B] text-[#EDE8DE] selection:bg-[#C99742]/30 selection:text-[#F8F5EE] font-sans-clean antialiased overflow-x-hidden">
      
      {/* Legal Age Verification Modal */}
      {showAgeGate && (
        <AgeGateModal
          onConfirm={handleAgeConfirm}
          onReject={handleAgeReject}
        />
      )}

      {/* Primary Sticky Luxury Navigation */}
      <Navbar
        onOpenConcierge={() => {
          const contactEl = document.getElementById('contact');
          contactEl?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Experience Flow */}
      <main>
        {/* Hero Section */}
        <Hero
          onDiscoverClick={() => {
            const spiritsEl = document.getElementById('spirits');
            spiritsEl?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Brand Heritage & Story */}
        <AboutSection />

        {/* The 5 Alchemy Pillars of STSP Distillation Craft */}
        <CraftStorySection />

        {/* Full Spirits Showcase & Portfolio (Single Malts, Peated, Cask Finish, Botanicals) */}
        <SpiritsShowcase onInquireSpirit={handleInquireSpirit} />

        {/* Sensory Tasting Room with Aroma/Palate/Finish breakdown */}
        <TastingExperience />

        {/* Brand Manifesto & Philosophy ("Every Spirit Has a Story") */}
        <PhilosophySection />

        {/* Terroir & Cultural Geography of India */}
        <IndianHeritageSection />

        {/* Signature Cocktail Rituals & Master Mixology Recipes */}
        <CocktailRituals />

        {/* Curated Venues, Luxury Palaces, Duty-Free Cellars & State Filter */}
        <WhereToFindUs />

        {/* Private Concierge, Cask Inquiries, VIP Bookings */}
        <ContactSection />
      </main>

      {/* Luxury Footer with Governance, License Notes & Legal Drinking Age */}
      <Footer onOpenAgeGate={() => setShowAgeGate(true)} />

    </div>
  );
}
