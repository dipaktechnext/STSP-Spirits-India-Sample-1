import { SpiritProduct } from '../types';

import heroBottleImg from '../assets/images/hero_whisky_bottle_1786962471423.jpg';
import singleMaltImg from '../assets/images/stsp_single_malt_1786962551678.jpg';
import peatedImg from '../assets/images/stsp_peated_whisky_1786962606254.jpg';
import sherryImg from '../assets/images/stsp_sherry_cask_1786962571618.jpg';
import botanicalImg from '../assets/images/stsp_botanical_craft_1786962588232.jpg';

export const SPIRITS_COLLECTION: SpiritProduct[] = [
  {
    id: 'stsp-royal-reserve-single-malt',
    name: 'STSP Royal Reserve Single Malt',
    collection: 'single-malt',
    badge: 'Flagship Expression',
    subtitle: 'Indian Six-Row Malt • Himalayan Spring Runoff',
    tagline: 'A bold, silky tapestry of caramelized tropical honey, dried stone fruits, and subtle sandalwood spice.',
    abv: '46.0% ABV',
    origin: 'Rajasthan & Northern Foothills, India',
    caskType: 'First-Fill Ex-Bourbon & Custom Charred Indian Oak',
    volume: '750ml',
    ageStatement: 'Aged in Dynamic Tropical Climate',
    colorName: 'Deep Polished Amber with Sunlit Honey Highlights',
    hexColor: '#D49438',
    imageUrl: singleMaltImg,
    description: 'Distilled exclusively from indigenous six-row barley nurtured in the sun-drenched plains of northern India, and tempered by pristine Himalayan meltwater. Double-distilled in bespoke copper pot stills for unrivaled depth.',
    longStory: 'STSP Royal Reserve represents the apex of modern Indian distillation. The intense diurnal temperature shifts of northern India accelerate maturation, extracting deep vanillins, roasted almond notes, and toasted oak tannins at three times the speed of traditional cool-climate regions. The result is a vibrant, velvety spirit with an unmistakably sovereign presence.',
    tastingNotes: {
      aroma: {
        title: 'Aroma (The Nose)',
        notes: ['Honeycomb', 'Candied Orange Peel', 'Toasted Kashmiri Almonds', 'Bourbon Vanilla Pods'],
        description: 'Opens with rich waves of wildflower honey, ripe apricot, and Madagascar vanilla, followed by delicate whispers of roasted Indian spices and subtle cedar wood.'
      },
      palate: {
        title: 'Palate (The Body)',
        notes: ['Caramelized Figs', 'Crushed Nutmeg', 'Creamy Malt Biscuit', 'Sultanas & Dates'],
        description: 'Luxuriously full-bodied and textured. Warm butterscotch and rich stone fruits burst across the palate, balanced by toasted coconut flakes and warm baking spices.'
      },
      finish: {
        title: 'Finish (The Savor)',
        notes: ['Sandalwood Echo', 'Dark Cocoa nibs', 'Velvety Sweet Oak', 'Lingering Warmth'],
        description: 'Exceptionally long, elegant, and harmonious. Lingers with notes of dark cacao, gentle spice, and fragrant Indian sandalwood.'
      }
    },
    flavorProfile: [
      { attribute: 'Honeyed Sweetness', score: 88, color: '#E5A93C' },
      { attribute: 'Rich Oak & Wood', score: 78, color: '#9B5B28' },
      { attribute: 'Tropical Fruitiness', score: 85, color: '#E87D3E' },
      { attribute: 'Spice & Warmth', score: 68, color: '#C4512D' },
      { attribute: 'Peat / Smoke', score: 15, color: '#736B63' },
      { attribute: 'Malt Richness', score: 92, color: '#C99742' }
    ],
    signatureServe: {
      name: 'The Sovereign Neat Pour',
      glass: 'Heavy Base Crystal Glencairn Glass',
      description: 'Serve at 18-20°C. Allow to breathe for 3 minutes. Add two drops of spring water to release the bouquet of Himalayan florals and honeyed oak.',
      garnish: 'Expressed flame-singed orange peel twist on the rim.'
    },
    awards: ['Gold Medal — World Spirits Guild 2025', 'Best Indian Single Malt — Asian Spirits Masters', '96 Points — Global Spirits Journal'],
    specs: [
      { label: 'Barley Strain', value: '100% Indian Six-Row Malt' },
      { label: 'Still Type', value: 'Bespoke Copper Pot Stills' },
      { label: 'Filtration', value: 'Non-Chill Filtered' },
      { label: 'Natural Color', value: '100% Natural, No Added Caramel' },
      { label: 'Annual Loss (Angel’s Share)', value: '11.8% per annum' }
    ]
  },
  {
    id: 'stsp-himalayan-peated-reserve',
    name: 'STSP Himalayan Peated Reserve',
    collection: 'peated',
    badge: 'Smoky & Intense',
    subtitle: 'Smoked Barley • Charred Virgin Cask Finish',
    tagline: 'An intoxicating union of smoldering aromatic peat smoke, charred campfire cedar, and rich spiced toffee.',
    abv: '48.5% ABV',
    origin: 'Northern Highlands & Foothills, India',
    caskType: 'Ex-Islay Quarter Casks & Charred Indian White Oak',
    volume: '750ml',
    ageStatement: 'Highland Terroir Maturation',
    colorName: 'Smoky Golden Topaz with Antique Bronze Rim',
    hexColor: '#B8782E',
    imageUrl: peatedImg,
    description: 'A daring exploration of peat and Indian character. Peated barley is carefully kiln-dried and double copper-distilled, delivering sweet highland smoke interwoven with exotic Indian cardamom, dark leather, and dried black cherries.',
    longStory: 'Crafted for those who revere bold complexity. We combine peat-smoked barley with the tropical heat and altitude of northern Indian aging cellars. The aggressive extraction yields a smoke profile that is neither medicinal nor harsh, but velvet-smooth, aromatic, and rich in spiced molasses.',
    tastingNotes: {
      aroma: {
        title: 'Aroma (The Nose)',
        notes: ['Smoldering Pine Embers', 'Charred Treacle', 'Cardamom Smoke', 'Leather & Tobacco Leaf'],
        description: 'Enticing clouds of sweet woodsmoke, toasted macadamias, cured dark plums, and fresh ginger spice, anchored by deep smoked oak.'
      },
      palate: {
        title: 'Palate (The Body)',
        notes: ['Spiced Toffee Pudding', 'Dark Chocolate Smoke', 'Clove & Pepper', 'Charred Sea Salt Caramel'],
        description: 'Vibrant and multi-layered. Waves of sweet peat smoke wrap around creamy toffee, espresso crema, and cracked black pepper before settling into rich dried fruits.'
      },
      finish: {
        title: 'Finish (The Savor)',
        notes: ['Campfire Cedar', 'Spicy Cinnamon Bark', 'Dark Roasted Coffee', 'Smoky Oak Tannins'],
        description: 'Immense persistence. The smoky ember warmth lingers for minutes, leaving traces of cocoa, roasted spices, and cured cedarwood.'
      }
    },
    flavorProfile: [
      { attribute: 'Honeyed Sweetness', score: 62, color: '#E5A93C' },
      { attribute: 'Rich Oak & Wood', score: 86, color: '#9B5B28' },
      { attribute: 'Tropical Fruitiness', score: 55, color: '#E87D3E' },
      { attribute: 'Spice & Warmth', score: 84, color: '#C4512D' },
      { attribute: 'Peat / Smoke', score: 94, color: '#5A544D' },
      { attribute: 'Malt Richness', score: 88, color: '#C99742' }
    ],
    signatureServe: {
      name: 'The Embers of Rajputana',
      glass: 'Crystal Rocks Tumbler with Hand-Carved Ice Sphere',
      description: 'Poured over a crystal ice sphere with a flamed cinnamon stick resting across the glass rim.',
      garnish: 'Charred cinnamon quill and a single luxardo maraschino cherry.'
    },
    awards: ['Double Gold — San Francisco World Spirits Competition', 'Master Peated Trophy — Luxury Spirits Expo', '97 Points — Connoisseur Digest'],
    specs: [
      { label: 'Peat Level', value: '42 PPM (Phenolic Content)' },
      { label: 'Cask Curation', value: 'Charred Level 4 Heavy Casks' },
      { label: 'Filtration', value: 'Non-Chill Filtered' },
      { label: 'Batch Size', value: 'Numbered Limited Small Batch' },
      { label: 'Angel’s Share', value: '12.4% per annum' }
    ]
  },
  {
    id: 'stsp-monsoon-cask-sherry-finish',
    name: 'STSP Monsoon Cask Sherry Finish',
    collection: 'cask-finish',
    badge: 'Rare Cask Strength',
    subtitle: 'Aged in Ex-Bourbon • Finished in Vintage Oloroso Butts',
    tagline: 'An opulent symphony of dark macerated cherries, black currants, walnut oil, and dark Spanish oak.',
    abv: '52.8% ABV (Cask Strength)',
    origin: 'Rajasthan Cellars, India',
    caskType: 'Primary Charred Oak finished 24 Months in 500L Andalusian Oloroso Butts',
    volume: '750ml',
    ageStatement: 'Double Cask Rare Release',
    colorName: 'Deep Mahogany with Gleaming Ruby Highlights',
    hexColor: '#7E2A1C',
    imageUrl: sherryImg,
    description: 'A monument to patience and cask wood selection. Primary matured in American oak, then transferred into seasoned 500-liter Spanish Oloroso sherry casks through two intense Indian monsoon cycles of humidity and heat.',
    longStory: 'The relentless humidity of the Indian monsoon pushes the whisky deep into the Spanish oak staves, pulling out deep dried fruit resins, rich rancio, dark chocolate, and roasted chestnuts. Bottled at natural cask strength with zero dilution or chill-filtration for maximum textural richness.',
    tastingNotes: {
      aroma: {
        title: 'Aroma (The Nose)',
        notes: ['Stewed Black Cherries', 'Spanish Raisins', 'Dark Cocoa Truffle', 'Cinnamon & Nutmeg'],
        description: 'Unapologetically decadent. Intense aromas of Christmas pudding, Medjool dates, old saddle leather, dark honey, and fortified grape richness.'
      },
      palate: {
        title: 'Palate (The Body)',
        notes: ['Dark Plum Jam', 'Toasted Walnuts', 'Blackberry Compote', 'Molasses & Clove'],
        description: 'Thick, coating, and velvety. An explosion of dark berries, roasted pecan, candied ginger, and bittersweet chocolate layered with sweet toasted oak.'
      },
      finish: {
        title: 'Finish (The Savor)',
        notes: ['Vintage Leather', 'Espresso Crema', 'Sherry Oak Resonance', 'Warming Spice'],
        description: 'Endless and majestic. Warm tannins, dried cherries, and rich cocoa linger with magnificent warmth and regal grace.'
      }
    },
    flavorProfile: [
      { attribute: 'Honeyed Sweetness', score: 82, color: '#E5A93C' },
      { attribute: 'Rich Oak & Wood', score: 92, color: '#9B5B28' },
      { attribute: 'Tropical Fruitiness', score: 80, color: '#E87D3E' },
      { attribute: 'Spice & Warmth', score: 76, color: '#C4512D' },
      { attribute: 'Peat / Smoke', score: 20, color: '#736B63' },
      { attribute: 'Malt Richness', score: 95, color: '#C99742' }
    ],
    signatureServe: {
      name: 'Monsoon Reserve Digestif',
      glass: 'Snifter or Nosing Glass',
      description: 'Serve neat at room temperature alongside a piece of 85% single-origin dark chocolate.',
      garnish: 'None required. Pure artisanal contemplation.'
    },
    awards: ['Best in Show — International Spirits Challenge', 'Cask Strength Champion — Asia Spirits Trophy', '98 Points — Master Cellar Review'],
    specs: [
      { label: 'Cask Origin', value: 'Jerez de la Frontera, Spain' },
      { label: 'Maturation Style', value: 'Double Wood Secondary Finish' },
      { label: 'Strength', value: 'Natural Cask Strength (52.8%)' },
      { label: 'Bottle Count', value: 'Strictly 1,800 Bottles Worldwide' },
      { label: 'Packaging', value: 'Hand-Wax Dipped Neck & Solid Wood Case' }
    ]
  },
  {
    id: 'stsp-indus-botanical-artisanal-spirit',
    name: 'STSP Indus Botanical Artisanal Spirit',
    collection: 'botanical',
    badge: 'Artisanal Craft Spirit',
    subtitle: '14 Hand-Harvested Himalayan Botanicals • Copper Vapor Infused',
    tagline: 'Crisp Himalayan wild juniper, fragrant Gondhoraj lime peel, Kashmiri saffron, and sun-dried Tellicherry pepper.',
    abv: '43.0% ABV',
    origin: 'Himalayan Foothills, Uttarakhand, India',
    caskType: 'Vapor-Infused Copper Alembic Still (Lightly Rested in French Oak)',
    volume: '750ml',
    ageStatement: 'Rest-Conditioned Artisanal Batch',
    colorName: 'Crystal Brilliant with Iridescent Silver Shimmer',
    hexColor: '#B4D6C1',
    imageUrl: botanicalImg,
    description: 'An elevated ode to the botanical bounty of the Indian subcontinent. Fourteen hand-picked wild botanicals from the high Himalayas to the Malabar coast, vapor-infused through our custom copper gin head.',
    longStory: 'We spent four years mapping the botanical terroir of India: wild juniper forage from 10,000 feet in Himachal, fresh Gondhoraj lime from Bengal, sweet coriander seeds from Rajasthan, and fragrant saffron threads from Pampore. Masterfully balanced to produce an ultra-luxurious, complex, and refreshing dry spirit.',
    tastingNotes: {
      aroma: {
        title: 'Aroma (The Nose)',
        notes: ['Fresh Pine Juniper', 'Zesty Gondhoraj Lime', 'Crushed Green Cardamom', 'Himalayan Wildflowers'],
        description: 'Vibrant, uplifting, and incredibly fresh. Bright citrus oils burst out immediately, followed by botanical alpine breeze, floral saffron, and warm earthy spice.'
      },
      palate: {
        title: 'Palate (The Body)',
        notes: ['Sweet Coriander', 'Grapefruit Zest', 'Kashmiri Saffron Whisper', 'Black Pepper Finish'],
        description: 'Silk-smooth on entry. Crisp juniper pine and vibrant lemon-lime zest are cushioned by a velvety texture with peppery cardamom warmth and delicate herbal complexity.'
      },
      finish: {
        title: 'Finish (The Savor)',
        notes: ['Lingering Citrus Oil', 'Cool Mountain Mint', 'Dry Mineral Crispness', 'Floral Echo'],
        description: 'Clean, long, and invigorating with a luxurious dry botanical snap that leaves the palate revitalized.'
      }
    },
    flavorProfile: [
      { attribute: 'Honeyed Sweetness', score: 35, color: '#E5A93C' },
      { attribute: 'Rich Oak & Wood', score: 25, color: '#9B5B28' },
      { attribute: 'Tropical Fruitiness', score: 75, color: '#E87D3E' },
      { attribute: 'Spice & Warmth', score: 70, color: '#C4512D' },
      { attribute: 'Peat / Smoke', score: 5, color: '#736B63' },
      { attribute: 'Malt Richness', score: 40, color: '#C99742' }
    ],
    signatureServe: {
      name: 'The Himalayan Mist G&T',
      glass: 'Fine Crystal Copa Glass',
      description: 'Fill with large clear ice cubes. Add 50ml STSP Botanical Spirit, 150ml premium elderflower Indian tonic water, gently stirred.',
      garnish: 'Freshly expressed Gondhoraj lime wheel and a sprig of charred mountain rosemary.'
    },
    awards: ['World Gin Awards — Best Indian Contemporary Botanical Spirit', 'Platinum Medal — Spirits of the East 2025', '95 Points — Global Bartender Guide'],
    specs: [
      { label: 'Botanical Count', value: '14 Native Indian Botanicals' },
      { label: 'Distillation Process', value: 'Slow Copper Vapor Extraction' },
      { label: 'Water Source', value: 'Himalayan Glacier Melt' },
      { label: 'Hero Botanicals', value: 'Gondhoraj Lime, Himalayan Juniper, Kashmiri Saffron' },
      { label: 'Texture', value: 'Ultra-Smooth, Non-Filtered Botanical Oils' }
    ]
  }
];

export const BRAND_HERO_IMAGE = heroBottleImg;
