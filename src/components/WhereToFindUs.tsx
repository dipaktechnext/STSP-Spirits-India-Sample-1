import React, { useState } from 'react';
import { MapPin, Building2, Phone, Search, Sparkles, Navigation, Globe, CheckCircle2, ChevronRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VENUE_LOCATIONS, STATES_FILTER } from '../data/locations';
import { VenueLocation } from '../types';

export const WhereToFindUs: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('All Locations');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedVenue, setSelectedVenue] = useState<VenueLocation | null>(VENUE_LOCATIONS[0]);

  const categories = [
    { id: 'all', label: 'All Venues' },
    { id: 'Luxury Hotel', label: 'Luxury Palaces & Hotels' },
    { id: 'Duty Free', label: 'International Duty Free' },
    { id: 'Speakeasy & Lounge', label: 'Curated Lounges' },
    { id: 'Exclusive Cellar', label: 'Private Cellars' }
  ];

  const filteredLocations = VENUE_LOCATIONS.filter((venue) => {
    const matchesState = selectedState === 'All Locations' || venue.state === selectedState;
    const matchesCategory = selectedCategory === 'all' || venue.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      venue.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      venue.state.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesCategory && matchesSearch;
  });

  return (
    <section id="locations" className="relative py-28 bg-[#0A0B0F] border-t border-[#C99742]/10 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#C99742]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#B8673E]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99742]/30 bg-[#12141D] text-[#E8C170] text-xs uppercase tracking-[0.25em] font-semibold mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#C99742]" />
            <span>Curated Distribution</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wider text-[#F8F5EE] mb-4">
            Where to <span className="gold-gradient-text">Experience STSP</span>
          </h2>

          <p className="text-[#BFB7A8] text-base sm:text-lg max-w-2xl mx-auto font-sans-clean font-light leading-relaxed">
            STSP Spirits are strictly allocated to India’s most iconic heritage palaces, bespoke speakeasies, Michelin establishments, and premier international duty free vaults.
          </p>

          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C99742] to-transparent mx-auto mt-6" />
        </div>

        {/* Filter & Search Bar */}
        <div className="rounded-2xl border border-[#C99742]/20 bg-[#0E1017]/90 p-4 sm:p-6 mb-12 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search input */}
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-[#8A8174] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city, venue or hotel..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#141722] text-xs sm:text-sm text-[#F3E2B8] placeholder-[#736B5E] focus:outline-none focus:border-[#C99742]"
              />
            </div>

            {/* State filter buttons */}
            <div className="md:col-span-8 flex flex-wrap gap-2 items-center">
              {STATES_FILTER.map((state) => (
                <button
                  key={state}
                  onClick={() => setSelectedState(state)}
                  className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider font-medium transition-all duration-200 cursor-pointer ${
                    selectedState === state
                      ? 'bg-[#C99742] text-[#08090C] font-semibold'
                      : 'border border-white/5 bg-[#141722] text-[#8E8679] hover:text-[#D1C9BC] hover:border-[#C99742]/30'
                  }`}
                >
                  {state}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Interactive Map & Venue Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Venue List */}
          <div className="lg:col-span-6 space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {filteredLocations.length > 0 ? (
              filteredLocations.map((loc) => (
                <div
                  key={loc.id}
                  onClick={() => setSelectedVenue(loc)}
                  className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer text-left ${
                    selectedVenue?.id === loc.id
                      ? 'border-[#C99742] bg-[#161925] shadow-xl shadow-[#C99742]/10 scale-[1.01]'
                      : 'border-white/5 bg-[#0E1017] hover:border-[#C99742]/30 hover:bg-[#12151E]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#1B1E2B] border border-[#C99742]/30 text-[10px] uppercase font-semibold text-[#E8C170] tracking-wider">
                      {loc.category}
                    </span>
                    <span className="text-xs font-mono text-[#8C8476]">
                      {loc.city}, {loc.state}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-[#F8F5EE] mb-1">
                    {loc.name}
                  </h3>

                  <p className="text-xs text-[#9E9587] mb-3 font-sans-clean">
                    {loc.address}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/5">
                    <span className="text-[10px] uppercase tracking-wider text-[#8A8174] mr-1">Allocated:</span>
                    {loc.featuredStock.map((stock, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded bg-[#131620] border border-[#C99742]/15 text-[10px] text-[#C4BDB0]"
                      >
                        {stock}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center rounded-2xl border border-white/5 bg-[#0E1017] text-[#8C8476]">
                <p>No distribution locations found matching your filter criteria.</p>
              </div>
            )}
          </div>

          {/* Right Column: Stylized Luxury Map Vault Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#C99742]/30 bg-[#0E1017] p-6 sm:p-8 relative overflow-hidden shadow-2xl shadow-black">
              
              {/* Map Canvas Visual Mockup */}
              <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-[#07090D] border border-white/10 flex items-center justify-center p-6 text-center">
                {/* Stylized Grid and Radar Circles */}
                <div className="absolute inset-0 bg-[radial-gradient(#C99742_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />
                <div className="absolute w-64 h-64 rounded-full border border-[#C99742]/15 animate-ping opacity-20" />
                <div className="absolute w-40 h-40 rounded-full border border-[#C99742]/30" />
                
                {/* Pin in center */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C99742] bg-[#141724] text-[#E8C170] shadow-2xl shadow-[#C99742]/40 mb-3 animate-bounce">
                    <MapPin className="w-7 h-7 text-[#C99742]" />
                  </div>
                  <h4 className="font-display text-sm sm:text-base font-bold text-[#F8F5EE]">
                    {selectedVenue ? selectedVenue.name : 'Select a Venue'}
                  </h4>
                  <p className="text-xs text-[#A89F91] mt-0.5">
                    {selectedVenue ? `${selectedVenue.city}, ${selectedVenue.state}` : 'India & International Vaults'}
                  </p>
                </div>
              </div>

              {/* Selected Venue Deep Dive Info */}
              {selectedVenue && (
                <div className="mt-6 space-y-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#C99742] font-semibold block">
                        Verified STSP Partner
                      </span>
                      <h4 className="font-display text-lg font-bold text-[#F7F3EB]">
                        {selectedVenue.name}
                      </h4>
                    </div>
                    {selectedVenue.isFlagship && (
                      <span className="px-2.5 py-1 rounded-full bg-[#C99742]/20 border border-[#C99742]/40 text-[10px] uppercase font-semibold text-[#E8C170]">
                        Flagship Cellar
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#B5ADA0] leading-relaxed">
                    <strong>Address:</strong> {selectedVenue.address}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-[#D1C9BC]">
                    <Phone className="w-4 h-4 text-[#C99742]" />
                    <span>Reservations & Vault Inquiries: <strong>{selectedVenue.phone}</strong></span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-[#C99742]/20 bg-[#12151F]">
                    <span className="text-[10px] uppercase tracking-wider text-[#8A8174] block mb-2">
                      Currently Allocated Expressions:
                    </span>
                    <div className="space-y-1">
                      {selectedVenue.featuredStock.map((stock, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-[#E8C170]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C99742]" />
                          <span>{stock}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
