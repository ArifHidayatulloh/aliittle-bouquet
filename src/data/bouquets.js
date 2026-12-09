export const BRAND = {
  name: 'A Little Bouquet',
  tagline: 'Your Kind of Bloom.',
  subTagline: 'Made with love, just for you ♡',
  motto: 'Small gift, meaningful moment',
  customBudgetHeadline: "You set the budget, we'll make it bloom.",
  instagramHandle: '@alittle.bouquet',
  instagramUrl: 'https://www.instagram.com/alittle.bouquet',
  whatsappNumber: '085695092549',
  whatsappUrl:
    'https://wa.me/6285695092549?text=Halo%20A%20Little%20Bouquet!%20Saya%20tertarik%20untuk%20konsultasi%20dan%20order%20buket.',
};

export const CATEGORIES = [
  'All Bouquets',
  'Fresh Flowers',
  'Money Bouquet',
  'Graduation & Gift',
];

export const BOUQUETS = [
  {
    id: 'rustic-sunshine-lilies',
    name: 'Rustic Sunshine & Lilies',
    category: 'Fresh Flowers',
    image: '/images/foto produk 3.png',
    description:
      'Sunflowers, pink roses, white lilies, and lavender wrapped in rustic burlap with a dark brown ribbon.',
  },
  {
    id: 'midnight-blue-money-bloom',
    name: 'Midnight Blue Money Bloom',
    category: 'Money Bouquet',
    image: '/images/foto produk 2.png',
    description:
      "Folded blue banknotes arranged as petals with baby's breath and blue hydrangea in navy-gold wrap.",
  },
  {
    id: 'maroon-graduation-bear',
    name: 'Maroon Graduation Bear Bouquet',
    category: 'Graduation & Gift',
    image: '/images/foto produk.png',
    description:
      'Cute graduation teddy bear nestled among deep burgundy gerberas and white carnations in maroon wrap.',
  },
  {
    id: 'blush-crescent-money',
    name: 'Blush Crescent Money Bouquet',
    category: 'Money Bouquet',
    image: '/images/foto produk 4.png',
    description:
      'Crescent moon arrangement of pink roses paired with fanned banknotes in soft blush pink wrapping.',
  },
];

export function getBouquetWhatsAppUrl(bouquetName) {
  const message = `Halo A Little Bouquet! Saya mau tanya-tanya tentang buket ${bouquetName}.`;
  return `https://wa.me/6285695092549?text=${encodeURIComponent(message)}`;
}
