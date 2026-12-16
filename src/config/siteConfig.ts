export interface DessertProduct {
  id: string;
  name: string;
  shortName: string;
  description: string;
  visualNote: string;
  image: string;
  imageAlt: string;
  /** Editable price placeholder — replace with confirmed INR price e.g. "₹120" */
  priceLabel: string;
  available: boolean;
  cardBg: string;
  accentBg: string;
  stickerText: string;
  handwrittenNote: string;
  badgeColor: string;
  flavorTag: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  sticker: string;
  rotation: number;
  aspect: 'square' | 'portrait';
}

export const SITE_CONFIG = {
  brandName: 'COCOMOCO CART',
  tagline: 'Little Cups. Big Happy Moments.',
  brandWorldSubtitle: "Cocomoco's little dessert world",
  mascots: {
    logo: '/images/cocomoco-logo.jpg',
    bubu: '/images/bubu-mascot.png',
    dudu: '/images/dudu-mascot.png',
  },
  heroHeadlineLines: ['GOOD MOOD.', 'GREAT MOUSSE.', 'ALWAYS.'],
  heroAltLine: "Life is sweeter when there's a little Cocomoco in it.",
  heroDescription:
    'Your favourite little dessert corner at Maidan. Fresh, creamy and made to make your day a little sweeter.',
  cityLabel: 'Maidan, Kolkata, West Bengal',
  /**
   * BUSINESS CONTACT & LINKS (EDITABLE)
   * Update whatsappNumber in international format without '+' or spaces (e.g. '9198XXXXXXXX')
   */
  whatsappNumber: '919000000000',
  displayPhone: '+91 90000 00000 (Update Number)',
  instagramHandle: '@cocomococart',
  instagramUrl: 'https://www.instagram.com/',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Maidan+Kolkata+West+Bengal',

  /**
   * DAILY CART STATUS PLACEHOLDERS (EDITABLE)
   * Because Cocomoco Cart moves around Maidan, update these daily or leave a friendly check-in note.
   */
  sellingHours: '4:00 PM – 8:30 PM (Evening Cart Hours — subject to weather)',
  currentLocationUpdate:
    'Around Maidan Greens, Kolkata (Exact spot shifts daily — tap WhatsApp to check where we parked today!)',
  availabilityNote: 'No fixed storefront — come catch our little cart in person around Maidan!',

  /**
   * DESSERT MENU (EDITABLE)
   * Toggle `available: false` to hide any item, or update `image` and `priceLabel`.
   */
  products: [
    {
      id: 'kitkat-choco-mousse',
      name: 'KITKAT CHOCO MOUSSE',
      shortName: 'KitKat Choco',
      description: 'Chocolatey, creamy and packed with that irresistible KitKat crunch.',
      visualNote: 'Chocolate mousse in a clear cup, layered with silky cocoa and crisp KitKat pieces.',
      image: '/images/kitkat-choco-mousse.jpg',
      imageAlt: 'Clear cup of KitKat Choco Mousse with chocolate layers, cream swirl and KitKat wafer pieces',
      priceLabel: '₹ Ask at Cart',
      available: true,
      cardBg: '#FFFAF2',
      accentBg: '#E8C98D',
      stickerText: 'Choco Crunch!',
      handwrittenNote: 'made for choco lovers ♡',
      badgeColor: '#795D4B',
      flavorTag: 'Rich Cocoa + Wafer Crunch',
    },
    {
      id: 'oreo-velvet-mousse',
      name: 'OREO VELVET MOUSSE',
      shortName: 'Oreo Velvet',
      description: "Smooth, dreamy and loaded with everyone's favourite Oreo goodness.",
      visualNote: 'Black-and-white Oreo mousse layers packed with visible crushed cookie crumbs.',
      image: '/images/oreo-velvet-mousse.jpg',
      imageAlt: 'Clear cup of Oreo Velvet Mousse with cookies-and-cream layers, crumbs and Oreo biscuit on top',
      priceLabel: '₹ Ask at Cart',
      available: true,
      cardBg: '#F4E8D5',
      accentBg: '#C9955C',
      stickerText: 'Cookies & Dream',
      handwrittenNote: 'ultra velvety swirl ✨',
      badgeColor: '#795D4B',
      flavorTag: 'Cookies & Cream Velvet',
    },
    {
      id: 'mango-vanilla-mousse',
      name: 'MANGO VANILLA MOUSSE',
      shortName: 'Mango Vanilla',
      description: 'A little tropical sunshine with creamy vanilla and delicious mango.',
      visualNote: 'Golden mango-coloured mousse layered with dreamy ivory vanilla in a clear cup.',
      image: '/images/mango-vanilla-mousse.jpg',
      imageAlt: 'Clear cup of Mango Vanilla Mousse with golden mango layers, cream and diced mango cubes',
      priceLabel: '₹ Ask at Cart',
      available: true,
      cardBg: '#F6E7C9',
      accentBg: '#E8C98D',
      stickerText: 'Sunny Cup ☀',
      handwrittenNote: 'sunshine in a cup!',
      badgeColor: '#795D4B',
      flavorTag: 'Tropical Mango + Vanilla',
    },
    {
      id: 'tiramisu',
      name: 'TIRAMISU',
      shortName: 'Tiramisu',
      description: 'Velvety mascarpone cream layers kissed with coffee and dusted in rich cocoa.',
      visualNote: 'Layered coffee-soaked sponge and mascarpone cream topped with cocoa powder.',
      image: '/images/tiramisu-cup.jpg',
      imageAlt: 'Clear cup of Tiramisu with mascarpone layers and dark cocoa dusting',
      priceLabel: '₹ Ask at Cart',
      available: true,
      cardBg: '#EDF0E6',
      accentBg: '#A9B59A',
      stickerText: 'Café Classic',
      handwrittenNote: 'cocoa-dusted bliss ♡',
      badgeColor: '#795D4B',
      flavorTag: 'Espresso + Mascarpone',
    },
  ] satisfies DessertProduct[],

  galleryItems: [
    {
      id: 'gal-1',
      image: '/images/kitkat-choco-mousse.jpg',
      alt: 'KitKat Choco Mousse cup close-up',
      caption: 'KitKat crunch hour ♡',
      sticker: 'CHOCO',
      rotation: -3,
      aspect: 'portrait',
    },
    {
      id: 'gal-2',
      image: '/images/gallery-flatlay.jpg',
      alt: 'Overhead flatlay of all four mousse cups with pastel spoons',
      caption: 'Four moods, one table ✨',
      sticker: 'YUM!',
      rotation: 2.5,
      aspect: 'square',
    },
    {
      id: 'gal-3',
      image: '/images/oreo-velvet-mousse.jpg',
      alt: 'Oreo Velvet Mousse layered dessert cup',
      caption: 'Cookies & daydreaming',
      sticker: 'FAVE',
      rotation: -2,
      aspect: 'portrait',
    },
    {
      id: 'gal-4',
      image: '/images/mango-vanilla-mousse.jpg',
      alt: 'Golden Mango Vanilla Mousse cup',
      caption: 'Golden hour sweetness ☀',
      sticker: 'SUNNY',
      rotation: 3.5,
      aspect: 'portrait',
    },
    {
      id: 'gal-5',
      image: '/images/story-picnic.jpg',
      alt: 'Mousse cups on a pink picnic blanket in sunny park grass',
      caption: 'Maidan picnic afternoons',
      sticker: 'PARK',
      rotation: -2.5,
      aspect: 'portrait',
    },
    {
      id: 'gal-6',
      image: '/images/tiramisu-cup.jpg',
      alt: 'Cocoa-dusted Tiramisu dessert cup',
      caption: 'Little coffee cloud ☁',
      sticker: 'SWEET',
      rotation: 2,
      aspect: 'portrait',
    },
  ] satisfies GalleryItem[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
