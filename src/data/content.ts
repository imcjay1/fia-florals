// ─────────────────────────────────────────────────────────────
// Workshops, wedding dates, reviews and FAQs.
// ─────────────────────────────────────────────────────────────

import wreathPhoto from '../assets/photos/wreath-workshop.jpg';
import pumpkinPhoto from '../assets/photos/pumpkin-workshop.jpg';

// Upcoming public workshops. Past dates hide themselves automatically.
// `date` and `endTime` use 24-hour time; `tickets` is the Ticket Tailor (or venue) booking link.
export const workshops = [
  {
    id: 'festive-wreath-3sixty-2026',
    name: 'Festive Wreath Workshop',
    date: '2026-11-19T18:30',
    endTime: '20:00',
    venue: '3SIXTY Sky Bar & Restaurant',
    town: 'Newcastle upon Tyne',
    address: '27 Rutherford Street', postcode: 'NE4 5BJ',
    price: '£50',
    priceValue: 50,
    blurb: 'Twenty-six floors above Newcastle. A festive cocktail on arrival, all materials included, and a fresh wreath to take home.',
    tickets: 'https://www.tickettailor.com/events/fiaflorals/2488556',
    image: wreathPhoto,
    imageAlt: 'Two guests holding the fresh Christmas wreaths they made',
  },
];

// Workshops already run — shown as proof on the Workshops page.
export const pastWorkshops = [
  { name: 'Summer Floral Workshop', where: 'Hatters Food Hall, Denton', when: 'August 2026' },
  { name: 'Pumpkin Floral Workshop', where: 'Hatters Food Hall, Denton', when: 'October 2026' },
];

export const privateWorkshopPhoto = { src: pumpkinPhoto, alt: 'Workshop guests behind the pumpkin floral centrepieces they made' };

// Wedding dates Sophia is already fully booked on (YYYY-MM-DD).
// The date checker on /weddings marks these as booked; every other date shows as available to enquire.
export const bookedWeddingDates: string[] = [];

// Reviews. Only publish quotes the customer has agreed to share.
export const reviews = [
  { quote: 'I love how every bunch is so unique, but you can still see your style in them all.', name: 'Becca', source: 'Instagram' },
  { quote: 'Exceptional personal service.', name: 'Jack', source: 'Facebook' },
  { quote: 'Beautiful, and full of so much love with each arrangement.', name: 'Sophie', source: 'Instagram' },
];

export const businessQuote = {
  quote: 'Every arrangement is made by Fia Florals, another small local business. So each bouquet supports two local businesses, not just one.',
  name: 'LM Stone Creative',
  context: 'weekly showroom flowers, Hyde',
};

// Frequently asked questions — only answers Sophia has confirmed.
export const faqs = [
  {
    q: 'Do you deliver or can I collect?',
    a: 'Both. Delivery is free in Denton, from £5 to Tameside and Stockport, from £7 to Manchester and from £10 to South and North Manchester (the exact cost is confirmed with your order). Or collect from my studio in Denton at a time we agree.',
  },
  {
    q: 'How much notice do you need?',
    a: 'Please order bouquets at least 48 hours ahead. I can’t take same-day or next-day orders, because every bouquet is made to order.',
  },
  {
    q: 'How much are your bouquets?',
    a: 'Hand-tied bouquets and vase arrangements are £50 small, £75 medium and £90 large. Subscriptions are £30, £40 or £50 per delivery.',
  },
  {
    q: 'Can I choose the flowers in my bouquet?',
    a: "Tell me the occasion and the colours you love and I'll design around them using the best seasonal stems of the week. Every bouquet is made to order, so no two are the same.",
  },
  {
    q: 'How do flower subscriptions work?',
    a: 'Choose a hand-tied bouquet or a vase arrangement, pick your size (£30, £40 or £50 per delivery), then weekly, fortnightly or monthly, on a Friday or a Monday. Delivery is free in Denton, with collection and further delivery available. With a vase subscription the vase is swapped at every delivery.',
  },
  {
    q: 'Do I need any experience for a workshop?',
    a: 'None at all. I guide you through every step and you take home what you make.',
  },
  {
    q: 'Can you run a private workshop for my group?',
    a: "Yes — at your home, your workplace or on a weekend away. Send a private workshop enquiry with your date and group size and I'll come back to you.",
  },
  {
    q: 'Do you do wedding flowers?',
    a: 'Yes, from bridal bouquets and buttonholes to table and ceremony flowers. My diary for 2027 is fully open — check your date on the weddings page.',
  },
  {
    q: 'What if I can’t make my workshop?',
    a: 'Give me at least 48 hours’ notice and you’ll get a full refund. With less than 48 hours’ notice, I’ll move you to another workshop date.',
  },
  {
    q: 'What if I’m not happy with my flowers?',
    a: 'Just let me know and I’ll make you a free replacement.',
  },
  {
    q: 'How much are gift vouchers?',
    a: 'Gift vouchers are from £50 to £150 and can be spent on bouquets, subscriptions or a workshop.',
  },
  {
    q: 'Can I add a card message?',
    a: 'Yes. Add your message at checkout and it goes in with the flowers.',
  },
];
