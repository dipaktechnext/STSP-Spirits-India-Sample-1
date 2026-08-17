import { CraftPillar } from '../types';
import copperStillsImg from '../assets/images/stsp_copper_stills_1786962488246.jpg';
import oakCellarImg from '../assets/images/stsp_oak_maturation_1786962505217.jpg';
import terroirImg from '../assets/images/stsp_heritage_terroir_1786962530963.jpg';
import singleMaltImg from '../assets/images/stsp_single_malt_1786962551678.jpg';
import heroImg from '../assets/images/hero_whisky_bottle_1786962471423.jpg';

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: 'sourcing',
    number: '01',
    title: 'Indigenous Grain & Himalayan Runoff',
    subtitle: 'The Foundation of Indian Terroir',
    description: 'We harvest nutrient-dense, indigenous six-row barley from the sun-drenched fertile plains of northern India. Cultivated by multi-generational farming families, our barley develops smaller grains packed with higher protein and intense enzymatic sweetness.',
    details: [
      '100% Indian Six-Row Winter Barley yielding richer malt oils and deep grain character',
      'Naturally filtered glacier meltwater sourced directly from high Himalayan springs',
      'Eco-sustainable agricultural practices supporting over 400 local farming cooperatives'
    ],
    highlight: 'Naturally high in husk content, imparting an unforgettable nutty and toasted malt foundation.',
    image: terroirImg
  },
  {
    id: 'distillation',
    number: '02',
    title: 'Custom Beaten Copper Pot Stills',
    subtitle: 'Slow, Artisanal Double-Distillation',
    description: 'Our wash and spirit stills were designed specifically for STSP Spirits, hand-hammered by master copper coppersmiths with extended swan necks and ascending lyne arms to maximize copper contact and reflux.',
    details: [
      'Ultra-slow wash run at low steam pressure to preserve delicate floral and citrus esters',
      'Narrow spirit cut captures only the crystalline heart of the run, discarding harsh feints',
      'Traditional double-distillation maximizing copper interaction to eliminate heavy sulfur compounds'
    ],
    highlight: 'Over 16 hours of continuous copper contact per batch produces a distillate of supreme purity and silkiness.',
    image: copperStillsImg
  },
  {
    id: 'maturation',
    number: '03',
    title: 'Dynamic Tropical Cask Maturation',
    subtitle: 'The Alchemy of Indian Heat & Humidity',
    description: 'Unlike cold maritime climates where whisky sleeps for decades, the intense seasonal climate of northern India causes the oak staves to expand and contract dynamically. Our whisky breathes deeply in our temperature-curated cellars.',
    details: [
      '11% to 14% annual Angel’s Share evaporation, concentrating essential oils and phenolic depth',
      'Accelerated interaction with charred American White Oak and seasoned Spanish Oloroso Sherry butts',
      'One year in our Indian maturation cellars imparts flavor complexity equivalent to 3+ years in temperate zones'
    ],
    highlight: 'Natural convection and desert-to-monsoon thermal shifts infuse unrivaled vanilla, spice, and toasted oak tannins.',
    image: oakCellarImg
  },
  {
    id: 'blending',
    number: '04',
    title: 'The Master Blender’s Alchemy',
    subtitle: 'Cask Curation with Uncompromising Discipline',
    description: 'Every single barrel is sampled, cataloged, and graded by our Master Blender. Only the barrels that achieve peak harmony between malt sweetness, spice, and oak character are chosen for our limited bottling runs.',
    details: [
      'Harmonization in marrying tuns for a minimum of 90 days before final release',
      'Zero chill-filtration, preserving natural fatty acids, ester chains, and mouthfeel',
      '100% natural cask color with zero added caramel coloring (E150a)'
    ],
    highlight: 'True craftsmanship is defined not by how much you bottle, but by the barrels you choose to let rest longer.',
    image: singleMaltImg
  },
  {
    id: 'bottling',
    number: '05',
    title: 'Hand-Finished Crystal Bottling',
    subtitle: 'A Regal Presentation for a Sovereign Spirit',
    description: 'Each decanter is crafted from ultra-flint heavyweight crystal, finished with an embossed copper and antique gold metal seal, individually hand-numbered and sealed with midnight black beeswax.',
    details: [
      'Custom heavy-base crystal decanter designed to refract ambient golden light',
      'Individual batch and bottle registration number handwritten by our cellar team',
      'Hand-dipped natural wax seal guaranteeing tamper-proof freshness and integrity'
    ],
    highlight: 'From the first gaze to the final pour, every touchpoint honors the timeless dignity of Indian luxury.',
    image: heroImg
  }
];
