import { SITE_URL } from "@/lib/site";

/**
 * Site facts and fallback content.
 *
 * Sources: the hotel's business brief, the client-supplied verified address and
 * coordinates, and the official website stillseason.defoy.in (rooms, dining,
 * amenities, policies). Remaining TODOs are noted below and in HANDOVER.md.
 */
export const site = {
  name: "Still Season",
  group: "Defoy Hotels & Resorts",
  tagline: "An unforgettable mountain escape.",
  description:
    "Still Season by Defoy is a boutique hotel in Laddi, Pahalgam, Kashmir — elegant rooms with mountain and river views, Aura Restaurant, a library bar, and a quieter pace. 25 rooms across six categories.",
  phone: "+91 95418 98817",
  phoneHref: "tel:+919541898817",
  whatsapp: "919541898817",
  email: "stillseason@defoy.in",
  address: "Laddi, Pahalgam, Jammu and Kashmir 192401, India",
  locality: "Laddi",
  town: "Pahalgam",
  district: "Anantnag",
  postalCode: "192401",
  coords: "33.942897371453576, 75.2893136329258",
  lat: 33.942897371453576,
  lng: 75.2893136329258,
  coordsDisplay: "33.9429° N · 75.2893° E",
  latDisplay: "33.9429° N",
  lngDisplay: "75.2893° E",
  elevation: "2,130 m",
  roomsTotal: 25,
  url: SITE_URL,
};

export const nav = [
  { label: "The hotel", href: "/hotel" },
  { label: "Rooms", href: "/stay" },
  { label: "Swimming pool", href: "/swimming-pool" },
  { label: "Dining", href: "/dining" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
  { label: "Blog", href: "/post" },
  { label: "Contact", href: "/contact" },
];

import { photo } from "@/lib/photos";
import type { StaticImageData } from "next/image";

const shot = (name: Parameters<typeof photo>[0]) => photo(name);

export const img = {
  hero: shot("balcony"),
  cabin: shot("facade"),
  valley: shot("lawn"),
  forest: shot("lawn"),
  aerial: shot("poster-1"),
  mist: shot("lawn-night"),
  green: shot("lobby"),
  dark: shot("corridor"),
  tree: shot("lawn"),
  pines: shot("lawn"),
  dock: shot("balcony"),
  stars: shot("lounge"),
  roomWarm: shot("suite-king-1"),
  roomBed: shot("suite-king-2"),
  roomSuite: shot("presidential-room"),
  roomLight: shot("suite-king-5"),
};

export type Room = {
  slug: string;
  name: string;
  short: string;
  count: string;
  description: string;
  long: string;
  image: StaticImageData;
  gallery: StaticImageData[];
  amenities: string[];
  bestFor: string;
};

/** 25 rooms across six categories. Room-level details marked TODO in
 *  HANDOVER.md are pending confirmation; others come from the official site. */
export const rooms: Room[] = [
  {
    slug: "superior-room",
    name: "Superior Room",
    short: "Superior",
    count: "7 rooms",
    description:
      "A mountain-facing room with a king bed, an elegant living area and wide windows that bring the Himalayas into the room.",
    long:
      "The Superior Room is built around the view: 40 m², a king bed, an elegant living area and expansive windows with skyline views. Fast Wi-Fi, a large flat-screen TV, a premium sound system, a well-stocked minibar, a soaking tub and designer toiletries complete the room.",
    image: shot("suite-king-2"),
    gallery: [
      shot("suite-king-2"),
      shot("suite-king-3"),
      shot("room-31"),
      shot("room-detail"),
      shot("bathroom"),
    ],
    amenities: [
      "Mountain view",
      "King bed (76 × 80 in)",
      "40 m²",
      "Elegant living area",
      "Soaking tub",
      "Fast Wi-Fi",
      "Smart TV & sound system",
      "Minibar",
    ],
    bestFor: "Guests who want the mountains in the room",
  },
  {
    slug: "premium-balcony-room",
    name: "Premium Room with Balcony",
    short: "Premium",
    count: "11 rooms",
    description:
      "A king bed, a separate seating area, a work desk and a private balcony facing the hills and the river below.",
    long:
      "Eleven Premium Rooms with Balcony. Each has a king bed, a cozy reading nook, a separate seating area and a spacious work desk, with high-speed Wi-Fi, a smart TV, a minibar, an en-suite bathroom and premium toiletries. The balcony is positioned to make the most of the surrounding hills and the Lidder valley below.",
    image: shot("suite-king-1"),
    gallery: [
      shot("suite-king-1"),
      shot("balcony"),
      shot("suite-king-4"),
      shot("room-detail"),
      shot("bathroom-2"),
    ],
    amenities: [
      "Private balcony",
      "King bed (72 × 78 in)",
      "Separate seating area",
      "Spacious work desk",
      "High-speed Wi-Fi",
      "Smart TV",
      "Minibar",
      "En-suite bathroom",
      "Premium toiletries",
    ],
    bestFor: "Couples and slow mornings",
  },
  {
    slug: "executive-suite",
    name: "Executive Suite",
    short: "Executive",
    count: "3 suites",
    description:
      "More room to stretch out, with an elegant living area and the calm attention to detail the property is known for.",
    long:
      "Three Executive Suites offer a generous living area and a bedroom designed for a slower, longer stay. Expansive windows bring the valley into the suite; premium bedding, curated furnishings and thoughtful amenities make it easy to settle in.",
    image: shot("presidential-suite"),
    gallery: [
      shot("presidential-suite"),
      shot("suite-king-5"),
      shot("lounge"),
      shot("bathroom-3"),
    ],
    amenities: [
      "Elegant living area",
      "King bed",
      "Expansive windows",
      "High-speed Wi-Fi",
      "Smart TV",
      "Espresso machine",
      "Rain shower",
      "Exclusive bath products",
    ],
    bestFor: "Longer stays and unhurried evenings",
  },
  {
    slug: "executive-suite-with-balcony",
    name: "Executive Suite with Balcony",
    short: "Executive + balcony",
    count: "2 suites",
    description:
      "The extra space of an Executive Suite, with a premium balcony and a valley view.",
    long:
      "Two Executive Suites come with a premium balcony facing the valley. At 30 m² they pair a king bed with a separate seating area and a spacious work desk; an espresso machine, rain shower and exclusive bath products make the suite feel like a private retreat.",
    image: shot("presidential-room"),
    gallery: [
      shot("presidential-room"),
      shot("balcony"),
      shot("suite-king-6"),
      shot("bathroom-4"),
    ],
    amenities: [
      "Premium balcony with valley view",
      "King bed (76 × 80 in)",
      "30 m²",
      "Separate seating area",
      "Spacious work desk",
      "Espresso machine",
      "Rain shower",
      "High-speed Wi-Fi",
    ],
    bestFor: "Couples who want space and a view",
  },
  {
    slug: "family-room",
    name: "Family Room",
    short: "Family",
    count: "1 room",
    description:
      "Room for everyone, with a layout made for families travelling together.",
    long:
      "A single, generously proportioned Family Room for guests travelling with children or extra luggage. Shared time in the room and quiet corners for when the day is done — the practical choice for a family stay. TODO: confirm bed configuration and occupancy with the hotel.",
    image: shot("family-room"),
    gallery: [
      shot("family-room"),
      shot("room-32"),
      shot("room-34"),
      shot("bathroom-5"),
    ],
    amenities: [
      "Sleeps a family",
      "Wi-Fi",
      "Room service",
      "Daily housekeeping",
      "Breakfast available",
    ],
    bestFor: "Families travelling together",
  },
  {
    slug: "presidential-room",
    name: "Presidential Room",
    short: "Presidential",
    count: "1 room",
    description:
      "The finest room in the house, with a jacuzzi as its signature feature.",
    long:
      "One Presidential Room, set apart by a jacuzzi and the most generous interiors on the property. For a celebration, a milestone, or simply a stay you want to remember, this is the room we suggest. TODO: confirm exact size, bed type and occupancy with the hotel.",
    image: shot("green-room"),
    gallery: [
      shot("green-room"),
      shot("green-room-2"),
      shot("room-40"),
      shot("bathroom-6"),
    ],
    amenities: [
      "Jacuzzi",
      "Generous interiors",
      "Wi-Fi",
      "Room service",
      "Daily housekeeping",
      "Breakfast available",
    ],
    bestFor: "Celebrations and special stays",
  },
];

export const gallery = [
  { src: shot("balcony"), alt: "Two chairs on a private balcony facing the mountains", span: "wide" },
  { src: shot("exterior"), alt: "Still Season in the autumn light", span: "std" },
  { src: shot("facade"), alt: "The facade after fresh snow", span: "std" },
  { src: shot("lounge"), alt: "The lounge with deep sofas and garden views", span: "wide" },
  { src: shot("reception"), alt: "The carved reception desk", span: "std" },
  { src: shot("corridor"), alt: "A quiet corridor on the room floor", span: "std" },
  { src: shot("suite-king-1"), alt: "A warm, timber-lined bedroom", span: "wide" },
  { src: shot("green-room"), alt: "A room with a green feature wall", span: "std" },
  { src: shot("restaurant"), alt: "The dining room with its timber ceiling", span: "wide" },
  { src: shot("breakfast"), alt: "The breakfast buffet", span: "std" },
  { src: shot("family-room"), alt: "The Family Room with two beds", span: "wide" },
  { src: shot("presidential-room"), alt: "The Presidential Room", span: "std" },
  { src: shot("bathroom"), alt: "A marble bathroom with a walk-in shower", span: "std" },
  { src: shot("approach"), alt: "The staircase in the main house", span: "wide" },
  { src: shot("poster-1"), alt: "A bedroom in the late-afternoon light", span: "std" },
  { src: shot("poster-2"), alt: "The dining room at dinner time", span: "wide" },
];

/** Static fallback posts — used when Sanity credentials are absent. */
export const posts = [
  {
    slug: "the-art-of-a-slow-morning",
    title: "The art of a slow morning",
    excerpt:
      "Before the day asks anything of you: tea, a chair on the balcony, and the hills doing what they have always done.",
    date: "12 October 2025",
    read: "4 min",
    category: "Notes from the property",
    image: shot("balcony"),
    heroImage: shot("lawn"),
    quote: "The first hour of the day belongs to the mountains. Everything else arrives later.",
    body: [
      "There is a moment, a little before six, when the valley is still holding its breath. The pines are dark against a sky that has not decided on a colour yet, and the mountains are the loudest thing in sight.",
      "Guests who arrive from the city tend to wake early on the first morning, still running on the speed of their week. They step out onto the balcony with a cup of tea and listen. By the third morning, they are sleeping in — and that, we think, is the point.",
      "We do not schedule anything at this hour. There is hot water for tea, a chair facing the view, and a road that follows the pines for as long as you want to walk it.",
      "If you come, set an alarm for one morning. Just one. Stand outside before the valley gets busy with itself. The mountains will already be there, doing exactly what they have always done.",
    ],
  },
  {
    slug: "six-ways-to-stay",
    title: "Six ways to stay",
    excerpt:
      "From a Superior Room to the Presidential Room with a jacuzzi — a short guide to finding the right room at Still Season.",
    date: "28 September 2025",
    read: "5 min",
    category: "Field guide",
    image: shot("suite-king-2"),
    heroImage: shot("exterior"),
    quote: "The best room is the one that fits the way you actually travel.",
    body: [
      "Twenty-five rooms, six categories. It sounds like a lot of choice until you look at it a different way: each room exists for a particular kind of stay.",
      "Travelling light? A Superior Room gives you everything you need without anything you don't. Want the view from your own chair? The eleven Premium Rooms with Balcony are the ones people ask for by name.",
      "For more space, the Executive Suites add a sitting area — and two of them add a balcony as well. Families have a room of their own, and the Presidential Room, with its jacuzzi, is there for the stays that call for something special.",
      "Tell us how you like to travel when you enquire. We will point you to the right room rather than the most expensive one.",
    ],
  },
  {
    slug: "why-twenty-five-rooms-is-the-point",
    title: "Why twenty-five rooms is the point",
    excerpt:
      "A small property is not a limitation. It is the whole idea — on scale, attention and knowing a guest's name.",
    date: "9 September 2025",
    read: "5 min",
    category: "Philosophy",
    image: shot("facade"),
    heroImage: shot("lounge"),
    quote: "Twenty-five is not a number we settled on. It is the number the property could hold without becoming something else.",
    body: [
      "A larger hotel can be many things to many people. It can have three restaurants, a spa, a business centre, a lobby that smells the same in every city. There is nothing wrong with that. It is simply not what this property was built to do.",
      "Twenty-five rooms means that on a full night, there are at most a few dozen people on the property. It means the kitchen knows how you take your eggs. It means the person at reception remembers which room asked for an extra blanket.",
      "Small has its own kind of luxury. It is not the luxury of marble or chandeliers. It is the luxury of being recognised, of not repeating yourself, of a place that can adjust to the guest rather than asking the guest to adjust to the system.",
      "Guests sometimes ask whether we plan to expand. The honest answer is that expansion would change the thing they are asking about. Twenty-five rooms is the whole idea.",
    ],
  },
];

/** No curated reviews yet — guest notes arrive from Sanity / Google once configured. */
export const reviews: {
  name: string;
  from: string;
  rating: number;
  title?: string;
  body: string;
  date: string;
}[] = [];

export type Faq = {
  q: string;
  a: string;
  link?: { label: string; href: string };
};

/** Exact pin, opened as a place rather than raw coordinates in the copy. */
const mapsLocation = `https://www.google.com/maps/search/?api=1&query=${site.lat},${site.lng}`;

export const faqs: Faq[] = [
  {
    q: "Where is Still Season located?",
    a: "Still Season by Defoy is in Laddi, Pahalgam, in the Anantnag district of Jammu and Kashmir 192401, India. It sits in a quieter pocket of Pahalgam, close to the Lidder River and a short drive from Betaab Valley.",
    link: { label: "Open the location in Google Maps", href: mapsLocation },
  },
  {
    q: "How many rooms does Still Season have?",
    a: "25 rooms across six categories: 7 Superior Rooms, 11 Premium Rooms with Balcony, 3 Executive Suites, 2 Executive Suites with Balcony, 1 Family Room and 1 Presidential Room with a jacuzzi.",
  },
  {
    q: "What is included in a stay?",
    a: "Complimentary high-speed Wi-Fi, daily housekeeping, a 24-hour front desk and on-site self-parking. The property has an on-site restaurant and a library bar. TODO: confirm which meals are included in each room rate.",
  },
  {
    q: "How do I book a stay?",
    a: "Call or message +91 95418 98817 on WhatsApp, or use the enquiry form on this site. The team will confirm availability, room type and any preferences such as a mountain- or river-facing room.",
  },
  {
    q: "What are the check-in and check-out times?",
    a: "Check-in is at 2:00 PM and check-out is at 12:00 noon. Late check-out is subject to availability and may carry an additional charge.",
  },
  {
    q: "Do you arrange airport transfers?",
    a: "Yes — airport transfer can be arranged on request. Contact the hotel before arrival with your flight details.",
  },
  {
    q: "Are pets allowed?",
    a: "For the comfort of all guests, pets are generally not allowed.",
  },
];

export const policies = [
  {
    title: "Check-in & check-out",
    items: [
      "Check-in from 2:00 PM.",
      "Check-out by 12:00 noon.",
      "Late check-out is subject to availability and may incur additional charges.",
      "A valid government photo ID is required at check-in; foreign nationals must present a passport and visa.",
    ],
  },
  {
    title: "Reservations & payment",
    items: [
      "Reservations are confirmed by the hotel directly.",
      "Full payment is due at check-in unless otherwise stated.",
      "Special rates, packages and promotions are non-refundable and non-transferable.",
      "Smoking is only permitted in designated areas.",
    ],
  },
  {
    title: "Cancellations & refunds",
    items: [
      "Free cancellation up to 48 hours before the check-in date.",
      "Cancellations within 48 hours of check-in, and no-shows, incur the full cost of the reservation.",
      "Refunds are processed within 7–10 business days.",
    ],
  },
];
