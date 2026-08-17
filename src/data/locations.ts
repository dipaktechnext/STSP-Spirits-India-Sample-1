import { VenueLocation } from '../types';

export const VENUE_LOCATIONS: VenueLocation[] = [
  {
    id: 'taj-mahal-palace-mumbai',
    name: 'Harbour Bar & Sea Lounge at The Taj Mahal Palace',
    city: 'Mumbai',
    state: 'Maharashtra',
    category: 'Luxury Hotel',
    address: 'Apollo Bunder, Colaba, Mumbai 400001',
    phone: '+91 22 6665 3366',
    featuredStock: ['STSP Royal Reserve Single Malt', 'STSP Monsoon Cask Sherry Finish', 'STSP Indus Botanical Spirit'],
    isFlagship: true
  },
  {
    id: 'oberoi-amarvilas-agra',
    name: 'The Bar at The Oberoi Amarvilas',
    city: 'Agra',
    state: 'Uttar Pradesh',
    category: 'Luxury Hotel',
    address: 'Taj East Gate Road, Agra 282001',
    phone: '+91 562 223 1515',
    featuredStock: ['STSP Royal Reserve Single Malt', 'STSP Himalayan Peated Reserve']
  },
  {
    id: 'leela-palace-delhi',
    name: 'The Library Bar at The Leela Palace',
    city: 'New Delhi',
    state: 'Delhi NCR',
    category: 'Luxury Hotel',
    address: 'Diplomatic Enclave, Chanakyapuri, New Delhi 110023',
    phone: '+91 11 3933 1234',
    featuredStock: ['STSP Royal Reserve Single Malt', 'STSP Himalayan Peated Reserve', 'STSP Monsoon Cask Sherry Finish', 'STSP Indus Botanical Spirit'],
    isFlagship: true
  },
  {
    id: 'rambagh-palace-jaipur',
    name: 'Polo Bar at Rambagh Palace',
    city: 'Jaipur',
    state: 'Rajasthan',
    category: 'Luxury Hotel',
    address: 'Bhawani Singh Road, Jaipur 302005',
    phone: '+91 141 221 1919',
    featuredStock: ['STSP Royal Reserve Single Malt', 'STSP Monsoon Cask Sherry Finish'],
    isFlagship: true
  },
  {
    id: 'copitas-four-seasons-bengaluru',
    name: 'Copitas Lounge at Four Seasons Hotel',
    city: 'Bengaluru',
    state: 'Karnataka',
    category: 'Speakeasy & Lounge',
    address: '8, Bellary Rd, Dena Bank Colony, Ganganagar, Bengaluru 560032',
    phone: '+91 80 4522 2222',
    featuredStock: ['STSP Himalayan Peated Reserve', 'STSP Indus Botanical Spirit', 'STSP Royal Reserve Single Malt']
  },
  {
    id: 'cavatappi-goa',
    name: 'The St. Regis Whispering Vault',
    city: 'South Goa',
    state: 'Goa',
    category: 'Luxury Hotel',
    address: 'Mobor Beach, Cavelossim, Goa 403731',
    phone: '+91 832 662 1234',
    featuredStock: ['STSP Royal Reserve Single Malt', 'STSP Monsoon Cask Sherry Finish', 'STSP Indus Botanical Spirit']
  },
  {
    id: 'living-room-hyderabad',
    name: 'Park Hyatt Living Room Bar',
    city: 'Hyderabad',
    state: 'Telangana',
    category: 'Luxury Hotel',
    address: 'Road No. 2, Banjara Hills, Hyderabad 500034',
    phone: '+91 40 4949 1234',
    featuredStock: ['STSP Royal Reserve Single Malt', 'STSP Himalayan Peated Reserve']
  },
  {
    id: 'delhi-duty-free-t3',
    name: 'Delhi Duty Free Prestige Cellar (T3 International)',
    city: 'New Delhi',
    state: 'Delhi NCR',
    category: 'Duty Free',
    address: 'Terminal 3 International Departures, IGI Airport, New Delhi',
    phone: '+91 124 470 5000',
    featuredStock: ['STSP Monsoon Cask Sherry Finish (Exclusive Gift Box)', 'STSP Royal Reserve Single Malt', 'STSP Himalayan Peated Reserve', 'STSP Indus Botanical Spirit'],
    isFlagship: true
  },
  {
    id: 'mumbai-duty-free-t2',
    name: 'Mumbai Duty Free Connoisseur Collection (T2)',
    city: 'Mumbai',
    state: 'Maharashtra',
    category: 'Duty Free',
    address: 'Chhatrapati Shivaji Maharaj International Airport T2 Departures, Mumbai',
    phone: '+91 22 6685 1010',
    featuredStock: ['STSP Royal Reserve Single Malt', 'STSP Monsoon Cask Sherry Finish', 'STSP Himalayan Peated Reserve']
  },
  {
    id: 'dubai-duty-free-concourse-a',
    name: 'Dubai Duty Free Fine Spirits Vault (Terminal 3)',
    city: 'Dubai',
    state: 'International Duty Free',
    category: 'Duty Free',
    address: 'Concourse A, DXB Airport, Dubai, UAE',
    phone: '+971 4 216 2453',
    featuredStock: ['STSP Royal Reserve Single Malt', 'STSP Monsoon Cask Sherry Finish']
  },
  {
    id: 'hedonism-wines-london',
    name: 'Hedonism Wines & Spirits Mayfair',
    city: 'London',
    state: 'United Kingdom',
    category: 'Exclusive Cellar',
    address: '3-7 Davies St, London W1K 3LD, United Kingdom',
    phone: '+44 20 7290 7870',
    featuredStock: ['STSP Royal Reserve Single Malt', 'STSP Monsoon Cask Sherry Finish', 'STSP Himalayan Peated Reserve']
  }
];

export const STATES_FILTER = [
  'All Locations',
  'Maharashtra',
  'Delhi NCR',
  'Rajasthan',
  'Karnataka',
  'Goa',
  'Telangana',
  'International Duty Free',
  'United Kingdom'
];
