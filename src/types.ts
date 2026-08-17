export interface TastingNote {
  title: string;
  notes: string[];
  description: string;
  iconName?: string;
}

export interface FlavorIntensity {
  attribute: string;
  score: number; // 0 to 100
  color: string;
}

export interface SpiritProduct {
  id: string;
  name: string;
  collection: 'single-malt' | 'peated' | 'cask-finish' | 'botanical';
  badge: string;
  subtitle: string;
  tagline: string;
  abv: string;
  origin: string;
  caskType: string;
  volume: string;
  ageStatement?: string;
  colorName: string;
  hexColor: string;
  description: string;
  longStory: string;
  tastingNotes: {
    aroma: TastingNote;
    palate: TastingNote;
    finish: TastingNote;
  };
  flavorProfile: FlavorIntensity[];
  signatureServe: {
    name: string;
    glass: string;
    description: string;
    garnish: string;
  };
  imageUrl: string;
  awards: string[];
  specs: {
    label: string;
    value: string;
  }[];
}

export interface CraftPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  highlight: string;
  image: string;
}

export interface HeritageFeature {
  id: string;
  title: string;
  location: string;
  description: string;
  quote: string;
  badge: string;
}

export interface VenueLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  category: 'Luxury Hotel' | 'Speakeasy & Lounge' | 'Duty Free' | 'Exclusive Cellar' | 'Michelin / Fine Dining';
  address: string;
  phone: string;
  featuredStock: string[];
  isFlagship?: boolean;
}

export interface CocktailRecipe {
  id: string;
  name: string;
  spiritBase: string;
  category: string;
  glass: string;
  difficulty: 'Simple' | 'Artisanal' | 'Master Mixologist';
  flavorDescription: string;
  ingredients: string[];
  method: string[];
  garnish: string;
  iceType: string;
}
