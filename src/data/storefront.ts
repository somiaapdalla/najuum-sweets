export type Category =
  | 'All'
  | 'Cakes'
  | 'Cupcakes'
  | 'Cookies'
  | 'Donuts'
  | 'Chocolates'
  | 'Special Desserts';

export interface ProductVariant {
  label: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  serving: string;
  shortDescription: string;
  description: string;
  image: string;
  imagePosition?: string;
  imageZoom?: string;
  tag?: string;
  ingredients: string[];
  prepTime: string;
  variants: ProductVariant[];
}

export interface CartItem {
  key: string;
  productId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
}

export interface Review {
  id: string;
  name: string;
  occasion: string;
  city: string;
  rating: number;
  quote: string;
  favoriteTreat: string;
}

/**
 * Editable Contact Information for Najuum Sweets.
 * Replace the placeholder values below with your real business details anytime.
 */
export const CONTACT_CONFIG = {
  brandName: 'Najuum Sweets',
  whatsappDisplay: '[Your WhatsApp Number]',
  // Put only digits with country code (e.g. "252611234567") once ready.
  whatsappNumber: '252000000000',
  phoneDisplay: '[Your Phone Number]',
  phoneHref: 'tel:+252000000000',
  tiktokDisplay: '[Your TikTok Username or Link]',
  tiktokHref: 'https://www.tiktok.com/@najuumsweets',
  instagramDisplay: '[Your Instagram Link]',
  instagramHref: 'https://www.instagram.com/najuumsweets',
  locationDisplay: '[Your Business Location]',
  locationSublabel: 'Somalia · Fresh Local Delivery & Pickup',
  hours: 'Open Daily · 9:00 AM – 9:00 PM',
};

export const HERO_IMAGE = '/src/assets/images/hero_pink_desserts_1798453421584.jpg';

const IMG_CAKES = '/src/assets/images/category_cakes_1798453422834.jpg';
const IMG_CUPCAKES = '/src/assets/images/category_cupcakes_1798453421359.jpg';
const IMG_COOKIES = '/src/assets/images/category_cookies_1798453423358.jpg';
const IMG_DONUTS = '/src/assets/images/category_donuts_1798453423670.jpg';
const IMG_CHOCOLATES = '/src/assets/images/category_chocolates_1798453425502.jpg';

export const CATEGORIES: Category[] = [
  'All',
  'Cakes',
  'Cupcakes',
  'Cookies',
  'Donuts',
  'Chocolates',
  'Special Desserts',
];

export const PRODUCTS: Product[] = [
  {
    id: 'velvet-ribbon-heart-cake',
    name: 'Blush Ribbon Heart Cake',
    category: 'Cakes',
    price: 38,
    serving: 'Serves 8–10',
    shortDescription:
      'Vintage Lambeth-piped pink sponge layered with strawberry compote and silk vanilla buttercream.',
    description:
      'Our signature celebration cake features three fluffy vanilla-rose sponge layers filled with bright macerated strawberry compote and whipped Swiss meringue buttercream. Finished with delicate blush ruffles, lavender sugar blossoms, and satin ribbon bows.',
    image: IMG_CAKES,
    imagePosition: '50% 45%',
    tag: 'Signature',
    ingredients: ['Vanilla bean sponge', 'Fresh strawberries', 'Swiss meringue buttercream', 'Edible sugar pearls'],
    prepTime: '24 hours notice preferred',
    variants: [
      { label: '6-inch Heart', priceDelta: 0 },
      { label: '8-inch Heart', priceDelta: 16 },
      { label: 'Custom Note Card', priceDelta: 3 },
    ],
  },
  {
    id: 'two-tier-satin-cake',
    name: 'Royal Rose Tier Cake',
    category: 'Cakes',
    price: 85,
    serving: 'Serves 22–28',
    shortDescription:
      'Two-tier dreamy baby pink buttercream centerpiece tied with cream satin bows and fresh berries.',
    description:
      'Crafted for engagements, bridal showers, birthdays, and intimate celebrations. Each tier is frosted silky smooth in pale blush buttercream and crowned with ripe strawberries, fresh garden roses, and hand-tied cream satin ribbons.',
    image: HERO_IMAGE,
    imagePosition: '50% 42%',
    imageZoom: '1.12',
    tag: 'Celebration',
    ingredients: ['Almond-vanilla tiers', 'Raspberry cream filling', 'Whipped cream cheese frosting', 'Fresh strawberries'],
    prepTime: '48 hours notice',
    variants: [
      { label: '2-Tier Petite (20 guests)', priceDelta: 0 },
      { label: '2-Tier Grand (30 guests)', priceDelta: 30 },
    ],
  },
  {
    id: 'rose-lavender-cupcake-box',
    name: 'Lavender & Blush Cupcake Box',
    category: 'Cupcakes',
    price: 18,
    serving: 'Box of 6',
    shortDescription:
      'Plush vanilla and rosewater cupcakes crowned with swirled pink, cream, and lavender buttercream.',
    description:
      'An assorted keepsake box of six tender cupcakes topped with tall velvet buttercream swirls in baby pink, soft blush, ivory vanilla bean, and pastel lavender. Dusted with crushed freeze-dried strawberries, fragrant rose petals, and sugar pearls.',
    image: IMG_CUPCAKES,
    imagePosition: '50% 52%',
    tag: 'Bestseller',
    ingredients: ['Cultured butter', 'Madagascar vanilla', 'Freeze-dried strawberry', 'Dried rose petals'],
    prepTime: 'Same-day pickup available',
    variants: [
      { label: 'Box of 6', priceDelta: 0 },
      { label: 'Box of 12', priceDelta: 15 },
    ],
  },
  {
    id: 'strawberry-cream-cupcakes',
    name: 'Strawberry Cloud Cupcakes',
    category: 'Cupcakes',
    price: 16,
    serving: 'Box of 6',
    shortDescription:
      'Soft pink strawberry cupcakes filled with silky vanilla cream and berry crumble frosting.',
    description:
      'Baked fresh every morning with real strawberry reduction for a naturally tender crumb and pastel blush finish. Each cupcake hides a silky vanilla bean center and wears a cloud of strawberry buttercream.',
    image: HERO_IMAGE,
    imagePosition: '82% 62%',
    imageZoom: '1.85',
    ingredients: ['Strawberry puree', 'Buttermilk', 'Whipped vanilla frosting', 'White sugar pearls'],
    prepTime: 'Same-day pickup available',
    variants: [
      { label: 'Box of 6', priceDelta: 0 },
      { label: 'Box of 12', priceDelta: 13 },
    ],
  },
  {
    id: 'pink-petal-cookie-trio',
    name: 'Blush Bakery Cookie Platter',
    category: 'Cookies',
    price: 14,
    serving: 'Box of 6',
    shortDescription:
      'Strawberry crinkle cookies, rose-dipped heart shortbread, and ribbon-tied white chocolate chip.',
    description:
      'Our favorite bakery cookies arranged for effortless gifting. Includes chewy pink strawberry crinkles, buttery heart shortbread half-dipped in silky white chocolate with rose speckles, and warm golden white-chocolate chip cookies.',
    image: IMG_COOKIES,
    imagePosition: '50% 55%',
    tag: 'Gift Ready',
    ingredients: ['French butter', 'Belgian white chocolate', 'Freeze-dried strawberry', 'Organic rose petals'],
    prepTime: 'Fresh daily',
    variants: [
      { label: 'Box of 6', priceDelta: 0 },
      { label: 'Gift Box of 12', priceDelta: 12 },
    ],
  },
  {
    id: 'heart-shortbread-box',
    name: 'Sweetheart Rose Shortbread',
    category: 'Cookies',
    price: 12,
    serving: 'Box of 8',
    shortDescription:
      'Melt-in-your-mouth vanilla heart cookies half-dipped in creamy white chocolate and rose petals.',
    description:
      'Delicately crisp on the edges and tender inside, these heart-shaped butter cookies are hand-dipped in glossy ivory chocolate and finished with a whisper of ruby rose petals and edible shimmer.',
    image: IMG_COOKIES,
    imagePosition: '52% 65%',
    imageZoom: '1.5',
    ingredients: ['Sweet cream butter', 'Vanilla bean paste', 'White chocolate', 'Crushed rose petals'],
    prepTime: 'Fresh daily',
    variants: [
      { label: 'Box of 8', priceDelta: 0 },
      { label: 'Ribbon Box of 16', priceDelta: 10 },
    ],
  },
  {
    id: 'pastel-brioche-donut-box',
    name: 'Pastel Glazed Brioche Donuts',
    category: 'Donuts',
    price: 15,
    serving: 'Box of 4',
    shortDescription:
      'Pillow-soft brioche rings dipped in strawberry, lavender blueberry, vanilla bean, and berry sugar.',
    description:
      'Naturally leavened overnight for an airy cloud texture, our brioche donuts are hand-dipped in four signature glazes: glossy baby pink strawberry with white drizzle, dreamy lavender blueberry, speckled vanilla bean, and rose-berry sugar.',
    image: IMG_DONUTS,
    imagePosition: '50% 50%',
    tag: 'Fresh Morning',
    ingredients: ['Enriched brioche dough', 'Strawberry glaze', 'Blueberry-lavender icing', 'Vanilla bean'],
    prepTime: 'Baked each morning',
    variants: [
      { label: 'Box of 4', priceDelta: 0 },
      { label: 'Box of 8', priceDelta: 13 },
    ],
  },
  {
    id: 'strawberry-silk-donuts',
    name: 'Berry Drizzle Donut Duo',
    category: 'Donuts',
    price: 13,
    serving: 'Box of 4',
    shortDescription:
      'Strawberry-glazed brioche donuts finished with delicate white chocolate crisscross and berry crunch.',
    description:
      'Made for pink-loving brunch tables and sweet afternoon tea cravings. Soft golden brioche dipped twice in glossy baby pink strawberry glaze, striped with ivory chocolate, and topped with tart freeze-dried raspberries.',
    image: IMG_DONUTS,
    imagePosition: '22% 55%',
    imageZoom: '1.45',
    ingredients: ['Brioche dough', 'Fresh strawberry glaze', 'White chocolate drizzle', 'Raspberry crumble'],
    prepTime: 'Baked each morning',
    variants: [
      { label: 'Box of 4', priceDelta: 0 },
      { label: 'Box of 6', priceDelta: 6 },
    ],
  },
  {
    id: 'ruby-keepsake-truffle-box',
    name: 'Ruby & Pearl Chocolate Box',
    category: 'Chocolates',
    price: 26,
    serving: '16 Artisan Pieces',
    shortDescription:
      'Keepsake cream box filled with pink ruby truffles, white chocolate hearts, and hazelnut pralines.',
    description:
      'Presented in our signature cream-and-blush keepsake gift box tied with a silk ribbon. Includes silky pink ruby chocolate truffles, strawberry-dusted white chocolate hearts, dark sea-salt ganache squares, and roasted hazelnut pralines.',
    image: IMG_CHOCOLATES,
    imagePosition: '46% 48%',
    tag: 'Luxury Gift',
    ingredients: ['Ruby cacao chocolate', 'Roasted hazelnuts', 'Heavy cream ganache', 'Freeze-dried berry dust'],
    prepTime: 'Ready for pickup',
    variants: [
      { label: '16-Piece Keepsake Box', priceDelta: 0 },
      { label: '24-Piece Grand Box', priceDelta: 14 },
    ],
  },
  {
    id: 'chocolate-dipped-strawberries',
    name: 'Velvet Dipped Strawberries',
    category: 'Chocolates',
    price: 20,
    serving: 'Box of 12',
    shortDescription:
      'Plump ripe strawberries hand-dipped in silky dark and blush chocolate with delicate lace drizzle.',
    description:
      'Selected fresh each day for peak sweetness, dipped in tempered Belgian dark and pink-tinted white chocolate, and finished with fine ivory drizzle and delicate gold leaf flecks.',
    image: IMG_CHOCOLATES,
    imagePosition: '86% 48%',
    imageZoom: '1.55',
    ingredients: ['Fresh whole strawberries', 'Belgian dark chocolate', 'Blush white chocolate'],
    prepTime: 'Same-day crafted',
    variants: [
      { label: 'Box of 12', priceDelta: 0 },
      { label: 'Box of 24', priceDelta: 18 },
    ],
  },
  {
    id: 'raspberry-macaron-towers',
    name: 'Rose & Raspberry Macarons',
    category: 'Special Desserts',
    price: 22,
    serving: 'Box of 6 Grand',
    shortDescription:
      'Delicate blush almond meringue shells filled with whipped vanilla mascarpone and fresh raspberries.',
    description:
      'Our most photographed boutique treat. Crisp, airy baby pink macaron shells generously filled with vanilla bean mascarpone cream, circled with juicy whole raspberries, and garnished with miniature sugar roses.',
    image: HERO_IMAGE,
    imagePosition: '18% 68%',
    imageZoom: '1.9',
    tag: 'Limited Batch',
    ingredients: ['California almond flour', 'Mascarpone cream', 'Fresh raspberries', 'Rosewater essence'],
    prepTime: 'Daily limited batch',
    variants: [
      { label: 'Box of 6 Grand', priceDelta: 0 },
      { label: 'Box of 12 Grand', priceDelta: 20 },
    ],
  },
  {
    id: 'najuum-signature-tea-box',
    name: 'Najuum Dream Dessert Box',
    category: 'Special Desserts',
    price: 42,
    serving: 'Curated Set · 14 Treats',
    shortDescription:
      'Our sweetest tasting assortment combining mini cupcakes, heart cookies, dipped berries, and macarons.',
    description:
      'Designed to make someone feel cherished from the very first glance. This ribbon-wrapped blush gift box brings together Najuum Sweets favorites—soft cupcakes, heart shortbread, ruby bonbons, and pastel macarons—ready to share or surprise.',
    image: HERO_IMAGE,
    imagePosition: '52% 52%',
    tag: 'House Favorite',
    ingredients: ['Curated mini cupcakes', 'Macarons', 'Shortbread hearts', 'Chocolate truffles'],
    prepTime: '24 hours notice preferred',
    variants: [
      { label: 'Petite Box (10 treats)', priceDelta: -8 },
      { label: 'Signature Box (14 treats)', priceDelta: 0 },
      { label: 'Royal Box (24 treats)', priceDelta: 22 },
    ],
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Amina Hassan',
    occasion: 'Birthday Celebration',
    city: 'Mogadishu',
    rating: 5,
    quote:
      'The Blush Ribbon Heart Cake looked straight out of a fairytale and tasted even better. Soft sponge, balanced sweetness, and packaged so thoughtfully with satin ribbons.',
    favoriteTreat: 'Blush Ribbon Heart Cake',
  },
  {
    id: 'rev-2',
    name: 'Fadumo Warsame',
    occasion: 'Bridal Shower',
    city: 'Hargeisa',
    rating: 5,
    quote:
      'Ordering the Najuum Dream Dessert Box on WhatsApp took less than a minute. Every single cupcake and macaron arrived fresh, fragrant, and beautifully arranged.',
    favoriteTreat: 'Najuum Dream Dessert Box',
  },
  {
    id: 'rev-3',
    name: 'Hodan Abdi',
    occasion: 'Weekend Gift',
    city: 'Mogadishu',
    rating: 5,
    quote:
      'Those ruby chocolate truffles and pastel brioche donuts are my new obsession. Not too sugary, super creamy, and the prettiest unboxing experience I have ever had.',
    favoriteTreat: 'Ruby & Pearl Chocolate Box',
  },
];

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function buildWhatsAppUrl(message: string): string {
  const digits = CONTACT_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  quantity: number,
  unitPrice: number,
  variantLabel?: string
): string {
  const variantText = variantLabel ? ` (${variantLabel})` : '';
  const total = formatPrice(unitPrice * quantity);
  const message = `Hello Najuum Sweets! I would like to order:\n\n• Product: ${productName}${variantText}\n• Quantity: ${quantity}\n• Estimated Total: ${total}\n\nPlease let me know availability and delivery details. Thank you!`;
  return buildWhatsAppUrl(message);
}

export function buildCartWhatsAppUrl(
  items: Array<{
    name: string;
    variantLabel: string;
    quantity: number;
    unitPrice: number;
  }>,
  subtotal: number,
  giftNote?: string
): string {
  const lines = items.map(
    (item) =>
      `• ${item.quantity}x ${item.name} (${item.variantLabel}) — ${formatPrice(item.unitPrice * item.quantity)}`
  );
  const noteBlock = giftNote?.trim() ? `\n\nRibbon Gift Note: "${giftNote.trim()}"` : '';
  const message = `Hello Najuum Sweets! I would love to place the following order:\n\n${lines.join('\n')}\n\nSubtotal: ${formatPrice(subtotal)}${noteBlock}\n\nPlease confirm availability and delivery time. Thank you!`;
  return buildWhatsAppUrl(message);
}
