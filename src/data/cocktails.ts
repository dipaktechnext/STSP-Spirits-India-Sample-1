import { CocktailRecipe } from '../types';

export const SIGNATURE_COCKTAILS: CocktailRecipe[] = [
  {
    id: 'rajput-monsoon-old-fashioned',
    name: 'The Rajput Old Fashioned',
    spiritBase: 'STSP Royal Reserve Single Malt',
    category: 'Stirred & Regal',
    glass: 'Hand-Cut Crystal Old Fashioned Tumbler',
    difficulty: 'Artisanal',
    flavorDescription: 'Smoked organic jaggery syrup and aromatic cardamom bitters accent the rich vanilla and honey notes of our flagship single malt.',
    ingredients: [
      '60ml STSP Royal Reserve Single Malt',
      '10ml Palm Jaggery Reduction',
      '2 dashes House Cardamom & Orange Bitters',
      '1 dash Angostura Aromatic Bitters',
      'Spring water mist'
    ],
    method: [
      'In a mixing glass, combine jaggery reduction and bitters.',
      'Add STSP Royal Reserve Single Malt with artisanal block ice.',
      'Stir smoothly for 35 revolutions until silky and chilled.',
      'Strain over a single clear ice block in a crystal rocks glass.'
    ],
    garnish: 'Flame-expressed orange oil and charred star anise.',
    iceType: 'Single Crystal Clear Hand-Carved Ice Cube'
  },
  {
    id: 'himalayan-mist-highball',
    name: 'The Himalayan Mist Highball',
    spiritBase: 'STSP Indus Botanical Artisanal Spirit',
    category: 'Effervescent & Crisp',
    glass: 'Crystal Cut Highball Glass',
    difficulty: 'Simple',
    flavorDescription: 'Crisp mountain juniper, aromatic Gondhoraj lime, and botanical bubbles create an uplifting and revitalizing luxury aperitif.',
    ingredients: [
      '50ml STSP Indus Botanical Artisanal Spirit',
      '120ml Premium Indian Tonic Water or Soda',
      '10ml Fresh Gondhoraj Lime Juice',
      '3 drops Himalayan Pink Salt Saline Solution'
    ],
    method: [
      'Pack highball glass with pristine spear ice.',
      'Pour STSP Indus Botanical Spirit gently over the ice.',
      'Top with chilled premium tonic water.',
      'Lift gently with a bar spoon once to integrate effervescence without losing fizz.'
    ],
    garnish: 'Gondhoraj lime wheel and bruised Himalayan mountain thyme.',
    iceType: 'Clear Ice Spear'
  },
  {
    id: 'smokey-ember-manhattan',
    name: 'The Kashmiri Ember Manhattan',
    spiritBase: 'STSP Himalayan Peated Reserve',
    category: 'Complex & Deep',
    glass: 'Vintage Nick & Nora Glass',
    difficulty: 'Master Mixologist',
    flavorDescription: 'Rich highland peat smoke balanced by fortified sweet vermouth, dark cherry reduction, and a wisp of clove aromatic smoke.',
    ingredients: [
      '50ml STSP Himalayan Peated Reserve',
      '25ml Carpano Antica Sweet Vermouth',
      '5ml Luxardo Maraschino Liqueur',
      '2 dashes Peychaud’s Bitters',
      'Clove & cedar smoke wash'
    ],
    method: [
      'Smoke the Nick & Nora glass with charred cedar wood chips.',
      'Stir all liquid ingredients with dense ice until perfectly balanced and chilled.',
      'Strain into the cold, smoke-infused glass.'
    ],
    garnish: 'Brandied Griottines cherry on an antique gold cocktail pick.',
    iceType: 'Served Up (Chilled Stemware)'
  }
];
