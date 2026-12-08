import heroBouquetImg from '../assets/images/hero_signature_bouquet_1796708693052.jpg';
import romanticRosesImg from '../assets/images/collection_romantic_roses_1796708693934.jpg';
import celebrationPeoniesImg from '../assets/images/collection_celebration_peonies_1796708693118.jpg';
import atelierStoryImg from '../assets/images/atelier_craftsmanship_story_1796708695749.jpg';
import cinematicBannerImg from '../assets/images/cinematic_floral_banner_1796708694463.jpg';
import luxuryArrangementsImg from '../assets/images/luxury_arrangements_studio_1796708696414.jpg';
import {
  FeaturedCollectionItem,
  GalleryPost,
  OccasionCollectionItem,
  Product,
} from '../types/floral';

export const EDITORIAL_IMAGES = {
  heroBouquet: heroBouquetImg,
  romanticRoses: romanticRosesImg,
  celebrationPeonies: celebrationPeoniesImg,
  atelierStory: atelierStoryImg,
  cinematicBanner: cinematicBannerImg,
  luxuryArrangements: luxuryArrangementsImg,
};

export const FEATURED_COLLECTIONS: FeaturedCollectionItem[] = [
  {
    id: 'signature-bouquets',
    title: 'Signature Bouquets',
    kicker: 'Curated Atelier Originals',
    description:
      'Architectural hand-tied compositions pairing creamy garden roses, ranunculus, and silver-dollar eucalyptus in raw linen.',
    image: heroBouquetImg,
    imagePosition: 'object-center',
  },
  {
    id: 'romantic-roses',
    title: 'Romantic Roses',
    kicker: 'Velvet Crimson & Blush',
    description:
      'Long-stemmed O’Hara and Ecuadorian roses selected at peak bloom and finished with champagne silk ribbon.',
    image: romanticRosesImg,
    imagePosition: 'object-center',
  },
  {
    id: 'celebration-flowers',
    title: 'Celebration Flowers',
    kicker: 'Joyful Botanical Radiance',
    description:
      'Luminous coral peonies, cloud-like white hydrangeas, and airy delphiniums arranged for unforgettable milestones.',
    image: celebrationPeoniesImg,
    imagePosition: 'object-center',
  },
  {
    id: 'luxury-arrangements',
    title: 'Luxury Arrangements',
    kicker: 'Sculptural Vessel Design',
    description:
      'Statement ceramic and stoneware centerpieces featuring white anemones, café au lait dahlias, and trailing jasmine.',
    image: luxuryArrangementsImg,
    imagePosition: 'object-center',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'jardin-d-ivoire',
    name: "Jardin d'Ivoire",
    subtitle: 'Signature Travertine Bouquet',
    category: 'Signature Bouquets',
    occasions: ['Wedding', 'Anniversary', 'Love'],
    price: 16500,
    image: heroBouquetImg,
    imagePosition: 'object-center',
    description:
      'Our house signature composition balancing velvety white O’Hara garden roses, blush ranunculus, deep burgundy scabiosa, and silver eucalyptus.',
    stems: ['White O’Hara Garden Roses', 'Blush Ranunculus', 'Burgundy Scabiosa', 'Silver Eucalyptus'],
    careNote: 'Refresh cool water every 48 hours and trim stems diagonally by 1cm.',
    stemCount: '24–28 Stems',
    isBestseller: true,
  },
  {
    id: 'velours-cramoisi',
    name: 'Velours Cramoisi',
    subtitle: 'Hand-Tied Crimson & Blush Roses',
    category: 'Romantic Roses',
    occasions: ['Love', 'Anniversary', 'Birthday'],
    price: 14800,
    image: romanticRosesImg,
    imagePosition: 'object-center',
    description:
      'An intimate dialogue between deep crimson velvet roses and muted dusty-blush garden blooms, wrapped in unbleached linen and champagne satin.',
    stems: ['Crimson Velvet Roses', 'Muted Blush Garden Roses', 'Parvifolia Eucalyptus'],
    careNote: 'Keep away from direct afternoon heat; mist outer petals lightly each morning.',
    stemCount: '18–22 Stems',
    isBestseller: true,
  },
  {
    id: 'lumiere-pivoine',
    name: 'Lumière Pivoine',
    subtitle: 'Fluted Ceramic Peony Vessel',
    category: 'Celebration Flowers',
    occasions: ['Birthday', 'Celebrations', 'Anniversary'],
    price: 21500,
    image: celebrationPeoniesImg,
    imagePosition: 'object-center',
    description:
      'Joyous coral charm peonies paired with voluminous ivory hydrangeas, champagne spray roses, and tall delphinium spires in a keepsake fluted vessel.',
    stems: ['Coral Charm Peonies', 'Ivory Hydrangeas', 'Champagne Spray Roses', 'White Delphinium'],
    careNote: 'Top up vessel water daily; hydrangeas thrive with generous hydration.',
    stemCount: '28–32 Stems',
    isBestseller: true,
  },
  {
    id: 'nocturne-en-vert',
    name: 'Nocturne en Vert',
    subtitle: 'Forest Stoneware Centerpiece',
    category: 'Luxury Arrangements',
    occasions: ['Celebrations', 'Wedding', 'Anniversary'],
    price: 24500,
    image: luxuryArrangementsImg,
    imagePosition: 'object-center',
    description:
      'A gallery-worthy architectural centerpiece set in matte deep forest green ceramic, uniting dark-eyed white anemones, café au lait dahlias, and jasmine vines.',
    stems: ['White Panda Anemones', 'Café au Lait Dahlias', 'Blush Sweet Peas', 'Trailing Jasmine'],
    careNote: 'Designed in a hydrated artisan ceramic bowl; add fresh water gently every two days.',
    stemCount: '26–30 Stems',
    isBestseller: true,
  },
  {
    id: 'atelier-olive-blanc',
    name: 'Atelier Blanc & Olive',
    subtitle: 'Hand-Tied Bridal & Gift Wrap',
    category: 'Signature Bouquets',
    occasions: ['Wedding', 'Love', 'Birthday'],
    price: 13500,
    image: atelierStoryImg,
    imagePosition: 'object-left',
    description:
      'Crafted directly on our oak floral bench with ivory Avalanche roses, wild olive branches, and hand-frayed champagne silk ribbon.',
    stems: ['Ivory Avalanche Roses', 'Mediterranean Olive Branches', 'White Ranunculus'],
    careNote: 'Remove lower foliage before placing in a tall clear glass cylinder.',
    stemCount: '20–24 Stems',
    isBestseller: false,
  },
  {
    id: 'orchidee-royale',
    name: 'Orchidée Royale',
    subtitle: 'Salon Cascading Orchid Composition',
    category: 'Luxury Arrangements',
    occasions: ['Wedding', 'Celebrations'],
    price: 38000,
    image: cinematicBannerImg,
    imagePosition: 'object-right',
    description:
      'An extraordinary salon-scale arrangement featuring cascading white phalaenopsis orchids, garden roses, and architectural woodland branches.',
    stems: ['White Phalaenopsis Orchids', 'Ivory Garden Roses', 'Sculptural Branches'],
    careNote: 'Mist orchid blooms lightly and place in bright, indirect interior light.',
    stemCount: '35+ Stems',
    isBestseller: false,
  },
  {
    id: 'sonnet-de-rose',
    name: 'Sonnet de Rose',
    subtitle: 'Dusty Blush Silk Ribbon Wrap',
    category: 'Romantic Roses',
    occasions: ['Love', 'Anniversary'],
    price: 18500,
    image: romanticRosesImg,
    imagePosition: 'object-left',
    description:
      'Twenty-four long-stemmed blush and crimson garden roses conditioned for seven-day vase radiance and hand-wrapped in cotton rag paper.',
    stems: ['Quince Blush Roses', 'Velvet Red Roses', 'Seeded Eucalyptus'],
    careNote: 'Keep in a cool interior corner away from ripening fruit.',
    stemCount: '24 Stems',
    isBestseller: false,
  },
  {
    id: 'soleil-champagne',
    name: 'Soleil Champagne',
    subtitle: 'Luminous Milestone Arrangement',
    category: 'Celebration Flowers',
    occasions: ['Birthday', 'Celebrations'],
    price: 19200,
    image: celebrationPeoniesImg,
    imagePosition: 'object-right',
    description:
      'Golden-hour spray roses, fragrant sweet peas, and cloud hydrangeas curated to bring warmth to dining tables and milestone gatherings.',
    stems: ['Champagne Spray Roses', 'Creamy Hydrangeas', 'White Sweet Peas'],
    careNote: 'Trim stems cleanly every third day and refresh vase water.',
    stemCount: '22–26 Stems',
    isBestseller: false,
  },
];

export const OCCASION_ITEMS: OccasionCollectionItem[] = [
  {
    id: 'Birthday',
    title: 'Birthday',
    tagline: 'Radiant Blooms for Another Year',
    description:
      'Lush coral peonies, champagne spray roses, and joyful botanical textures wrapped for unforgettable birthday mornings in Lahore.',
    recommendedStems: 'Peonies · Champagne Roses · Delphinium',
    image: celebrationPeoniesImg,
    imagePosition: 'object-center',
  },
  {
    id: 'Anniversary',
    title: 'Anniversary',
    tagline: 'Timeless Elegance, Hand-Tied',
    description:
      'Enduring white O’Hara roses and sculpted stoneware arrangements celebrating years of shared quiet beauty and devotion.',
    recommendedStems: 'O’Hara Garden Roses · Ranunculus · Eucalyptus',
    image: heroBouquetImg,
    imagePosition: 'object-center',
  },
  {
    id: 'Wedding',
    title: 'Wedding',
    tagline: 'Bespoke Bridal & Salon Installations',
    description:
      'From intimate Nikkah hand-tied bouquets to sweeping architectural floral arches of phalaenopsis orchids and olive branches.',
    recommendedStems: 'Phalaenopsis Orchids · Avalanche Roses · Olive',
    image: cinematicBannerImg,
    imagePosition: 'object-right',
  },
  {
    id: 'Love',
    title: 'Love',
    tagline: 'Whispered in Crimson & Silk',
    description:
      'Velvety deep crimson and muted blush roses presented in raw ivory linen and champagne satin for heartfelt declarations.',
    recommendedStems: 'Crimson Roses · Blush Garden Roses · Linen',
    image: romanticRosesImg,
    imagePosition: 'object-center',
  },
  {
    id: 'Celebrations',
    title: 'Celebrations',
    tagline: 'Centerpieces for Memorable Gatherings',
    description:
      'Sculptural ceramic centerpieces and elevated dinner tablescapes designed for housewarmings, Eid soirées, and milestone toasts.',
    recommendedStems: 'Anemones · Café au Lait Dahlias · Jasmine',
    image: luxuryArrangementsImg,
    imagePosition: 'object-center',
  },
];

export const GALLERY_POSTS: GalleryPost[] = [
  {
    id: 'gal-1',
    image: heroBouquetImg,
    imagePosition: 'object-center',
    caption: 'Morning light across our Jardin d’Ivoire travertine study in Shahdara Town.',
    collectionTag: 'Atelier Morning',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-2',
    image: atelierStoryImg,
    imagePosition: 'object-center',
    caption: 'Hand-tying raw champagne silk around fresh Avalanche roses and olive.',
    collectionTag: 'Behind the Bench',
    aspectClass: 'aspect-square',
  },
  {
    id: 'gal-3',
    image: romanticRosesImg,
    imagePosition: 'object-center',
    caption: 'Velvet crimson meets muted blush in unbleached linen wrapping.',
    collectionTag: 'Romantic Roses',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-4',
    image: luxuryArrangementsImg,
    imagePosition: 'object-center',
    caption: 'Trailing jasmine and panda anemones in matte deep forest stoneware.',
    collectionTag: 'Vessel Studies',
    aspectClass: 'aspect-square',
  },
  {
    id: 'gal-5',
    image: celebrationPeoniesImg,
    imagePosition: 'object-center',
    caption: 'Coral peonies, hydrangeas, and brass shears prepared for weekend celebrations.',
    collectionTag: 'Celebration Edit',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-6',
    image: cinematicBannerImg,
    imagePosition: 'object-right',
    caption: 'Golden hour shadows across a private cascading orchid installation.',
    collectionTag: 'Salon Installations',
    aspectClass: 'aspect-square',
  },
];
