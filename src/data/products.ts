// ─────────────────────────────────────────────────────────────
// Shop products.
//
// HOW PAYMENTS WORK
// Each option below has a `stripe` field. Paste the matching Stripe Payment Link
// (Stripe dashboard → Payment Links → New) and that button goes straight to checkout.
// Leave it empty and the button becomes "Order on WhatsApp" with the choice pre-filled,
// so the shop works from day one.
//
// `price` is only the label shown on the site (e.g. '£45'). Leave it empty to hide it.
// The amount actually charged is always the one set in Stripe.
// ─────────────────────────────────────────────────────────────

import dahlia from '../assets/photos/sophia-dahlia.jpg';
import orchid from '../assets/photos/orchid-vase.jpg';
import wreath from '../assets/photos/wreath-workshop.jpg';
import { photos as g } from './gallery';

export type Choice = { label: string; note?: string };
export type Option = { key: string; price: string; stripe: string };

export type Product = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string[];
  images: { src: ImageMetadata; alt: string }[];
  kind: 'one-off' | 'subscription' | 'voucher';
  /** First selector shown on the product page (usually Size). */
  primary: { legend: string; choices: Choice[] };
  /** Optional second selector (Frequency for subscriptions). */
  secondary?: { legend: string; choices: Choice[] };
  /** One entry per combination. Key = "Primary" or "Primary|Secondary". */
  options: Option[];
  showPalette: boolean;
  checkoutNote: string;
  seo: { title: string; description: string };
};

export const palettes = [
  { id: 'florists-choice', label: "Let Sophia choose", a: '#C48D88', b: '#C9D5B5' },
  { id: 'soft-pastels', label: 'Soft pastels', a: '#F4C2B9', b: '#E7DDF2' },
  { id: 'bold-bright', label: 'Bold & bright', a: '#D9365E', b: '#F2A23A' },
  { id: 'whites-greens', label: 'Whites & greens', a: '#F7F3EA', b: '#9DB58A' },
];

const sizes = [{ label: 'Signature' }, { label: 'Deluxe' }, { label: 'Luxe' }];
const subSizes = [{ label: 'Small' }, { label: 'Medium' }, { label: 'Large' }];

export const products: Product[] = [
  {
    slug: 'hand-tied-bouquet',
    name: 'Hand-tied bouquet',
    eyebrow: "Florist's choice",
    summary: "Florist's choice of the best seasonal stems, layered in paper and set in a Fia Florals box or bag.",
    description: [
      "Tell me the occasion and the colours they love, and I'll design a bouquet just for them from the best seasonal stems of the week: big hydrangea heads, dahlias, roses, sea holly, delphinium, whatever is looking its best.",
      'Every bouquet is hand-tied to order and wrapped in layers of paper (kraft over blush, olive, lilac or ivory, depending on the flowers), then stood in a Fia Florals box or a gift bag with rope handles and finished with a round Fia Florals sticker.',
      'It comes with a card for your message and a card on caring for your flowers.',
    ],
    images: [
      { src: g.bqSophiaTwo.src, alt: g.bqSophiaTwo.alt },
      { src: g.bqDelphiniumBox.src, alt: g.bqDelphiniumBox.alt },
      { src: g.bqBrickBox.src, alt: g.bqBrickBox.alt },
      { src: g.bqWhiteBox.src, alt: g.bqWhiteBox.alt },
      { src: g.bqLilacSageBox.src, alt: g.bqLilacSageBox.alt },
      { src: g.bqRedRosesSageBox.src, alt: g.bqRedRosesSageBox.alt },
      { src: g.winterBox.src, alt: g.winterBox.alt },
      { src: g.bqWhiteCloseup.src, alt: g.bqWhiteCloseup.alt },
    ],
    kind: 'one-off',
    primary: { legend: 'Size', choices: sizes },
    options: [
      { key: 'Signature', price: '£50', stripe: 'https://buy.stripe.com/9B628rdcW0fb4K48s49AA00' },
      { key: 'Deluxe', price: '£75', stripe: 'https://buy.stripe.com/5kQ8wP1uee615O8fUw9AA01' },
      { key: 'Luxe', price: '£90', stripe: 'https://buy.stripe.com/7sYcN5b4Od1X90k0ZC9AA02' },
    ],
    showPalette: true,
    checkoutNote: "Please order at least 48 hours ahead (no same-day or next-day orders). At checkout you'll choose collection from my Denton studio or delivery (free in Denton, £5 to Tameside or Stockport, £7 to Manchester, £10 to North or South Manchester), then add the address, the date you need them and your card message.",
    seo: {
      title: 'Hand-tied bouquets — flower delivery in Manchester',
      description:
        'Bespoke hand-tied bouquets designed to order by Manchester florist Fia Florals. Choose your size and colours, then delivery or collection.',
    },
  },
  {
    slug: 'vase-arrangement',
    name: 'Vase arrangement',
    eyebrow: 'Ready to display',
    summary: 'Arrives ready to display — no trimming, no hunting for a vase.',
    description: [
      'A statement arrangement designed in a vase, so it goes straight onto the table, the mantelpiece or the reception desk: sunflowers and peonies in blue glass, yellow orchids in a pink glass bottle, or trailing amaranthus in a tall black vase.',
      'Perfect for gifts, offices and anyone who would rather not arrange flowers themselves.',
    ],
    images: [
      { src: g.bqSunflowerVase.src, alt: g.bqSunflowerVase.alt },
      { src: g.bqOrchidVase.src, alt: g.bqOrchidVase.alt },
      { src: g.bqAmaranthusVase.src, alt: g.bqAmaranthusVase.alt },
      { src: g.bqStripedVase.src, alt: g.bqStripedVase.alt },
      { src: orchid, alt: 'Pink orchid, anthurium and eucalyptus arrangement in a green glass vase' },
    ],
    kind: 'one-off',
    primary: { legend: 'Size', choices: sizes },
    options: [
      { key: 'Signature', price: '£50', stripe: 'https://buy.stripe.com/4gM3cv3Cm1jf1xS5fS9AA03' },
      { key: 'Deluxe', price: '£75', stripe: 'https://buy.stripe.com/dRm7sL7SC7HD3G04bO9AA04' },
      { key: 'Luxe', price: '£90', stripe: 'https://buy.stripe.com/bJe9ATdcW9PL7Wg6jW9AA05' },
    ],
    showPalette: true,
    checkoutNote: "Please order at least 48 hours ahead (no same-day or next-day orders). At checkout you'll choose collection from my Denton studio or delivery (free in Denton, £5 to Tameside or Stockport, £7 to Manchester, £10 to North or South Manchester), then add the address, the date you need it and your card message.",
    seo: {
      title: 'Vase arrangements — Manchester florist',
      description:
        'Fresh flower arrangements delivered in a vase, ready to display. Designed to order by Fia Florals, Manchester.',
    },
  },
  {
    slug: 'flower-subscription',
    name: 'Flower subscription',
    eyebrow: 'Fresh flowers, on repeat',
    summary: 'From £30 per delivery. Weekly, fortnightly or monthly, on a Friday or a Monday.',
    description: [
      'Brighten your home or elevate a workspace with seasonal blooms in rotation — set it up once and I handle the rest.',
      'Choose a hand-tied bouquet, or a vase arrangement with the vase swapped at every delivery.',
    ],
    images: [
      { src: g.bqSophiaSeated.src, alt: g.bqSophiaSeated.alt },
      { src: g.bqHydrangeaWhite.src, alt: g.bqHydrangeaWhite.alt },
      { src: g.bqGardenBox.src, alt: g.bqGardenBox.alt },
      { src: dahlia, alt: 'Dahlia and purple hydrangea subscription bouquet' },
    ],
    kind: 'subscription',
    primary: { legend: 'Size', choices: subSizes },
    secondary: {
      legend: 'How often',
      choices: [{ label: 'Weekly' }, { label: 'Fortnightly' }, { label: 'Monthly' }],
    },
    options: [
      { key: 'Small|Weekly', price: '£30', stripe: 'https://buy.stripe.com/bJebJ1a0KbXTb8s6jW9AA06' },
      { key: 'Small|Fortnightly', price: '£30', stripe: 'https://buy.stripe.com/aFabJ1dcWbXTccw8s49AA09' },
      { key: 'Small|Monthly', price: '£30', stripe: 'https://buy.stripe.com/3cI6oH5Ku9PLfoI5fS9AA0c' },
      { key: 'Medium|Weekly', price: '£40', stripe: 'https://buy.stripe.com/3cI14na0K0fbccw9w89AA07' },
      { key: 'Medium|Fortnightly', price: '£40', stripe: 'https://buy.stripe.com/5kQ6oHfl42nja4odMo9AA0a' },
      { key: 'Medium|Monthly', price: '£40', stripe: 'https://buy.stripe.com/14A28r4Gq3rn1xS7o09AA0d' },
      { key: 'Large|Weekly', price: '£50', stripe: 'https://buy.stripe.com/7sY7sL7SC1jf6Sc9w89AA08' },
      { key: 'Large|Fortnightly', price: '£50', stripe: 'https://buy.stripe.com/00w14nc8S4vrccw0ZC9AA0b' },
      { key: 'Large|Monthly', price: '£50', stripe: 'https://buy.stripe.com/cNi8wPdcW5zv7WgdMo9AA0e' },
    ],
    showPalette: false,
    checkoutNote:
      "Prices are per delivery: Small £30, Medium £40, Large £50, whichever frequency you choose. Deliveries are on a Friday or a Monday, free in Denton or collected from my studio. Delivery further afield is £5 to Tameside or Stockport, £7 to Manchester and £10 to North or South Manchester, and I'll confirm it with you after you sign up. Billing repeats automatically at the frequency you pick.",
    seo: {
      title: 'Flower subscription Manchester — weekly, fortnightly or monthly',
      description:
        'Seasonal flowers on repeat from Fia Florals. Hand-tied or vase arrangement, weekly, fortnightly or monthly, delivered or ready to collect in Manchester.',
    },
  },
  {
    slug: 'gift-voucher',
    name: 'Gift voucher',
    eyebrow: 'The gift of flowers',
    summary: 'For bouquets, subscriptions or a place at a workshop.',
    description: [
      'Let them choose — a Fia Florals gift voucher can be spent on bouquets, subscriptions or a floristry workshop.',
      'Choose the amount at checkout and the voucher is emailed to you to pass on.',
    ],
    images: [{ src: wreath, alt: 'Two friends holding the Christmas wreaths they made at a Fia Florals workshop' }],
    kind: 'voucher',
    primary: { legend: 'Voucher', choices: [{ label: 'Choose your amount', note: '£50 to £150' }] },
    options: [{ key: 'Choose your amount', price: '£50–£150', stripe: 'https://buy.stripe.com/eVq14n3Cm1jf1xSdMo9AA0f' }],
    showPalette: false,
    checkoutNote: 'Choose an amount from £50 to £150 and add the recipient’s name at checkout, and I’ll email the voucher to you.',
    seo: {
      title: 'Flower & workshop gift vouchers — Fia Florals Manchester',
      description:
        'Gift vouchers for bespoke bouquets, flower subscriptions and floristry workshops from Fia Florals, Manchester.',
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Lowest price label across a product's options, for "From £x" on cards. Empty when no prices set. */
export const fromPrice = (p: Product) => {
  const nums = p.options
    .map((o) => parseFloat((o.price.match(/[0-9]+(?:\.[0-9]+)?/) || [''])[0]))
    .filter((n) => !Number.isNaN(n));
  return nums.length ? `From £${Math.min(...nums).toFixed(nums.some((n) => n % 1) ? 2 : 0)}` : '';
};
