// The restaurant websites shown in the portfolio.
//
// These six are CONCEPT designs (invented restaurants), drawn by SiteMock.
// To show a real client website instead, replace an entry's name, kind, copy
// and photos with the client's own, and set `concept: false`.

import type { PackageId } from "./data";

export type Site = {
  id: string;
  name: string;
  kind: string;
  /** Shown in the preview's address bar. Not a real address. */
  url: string;
  concept: boolean;
  theme: "noir" | "smoke" | "cream" | "bold" | "lounge" | "coast";
  nav: "bar" | "pill" | "split";
  /** Each site has its own opening screen. */
  hero: "frame" | "poster" | "arch" | "brutal" | "outline" | "collage";
  /** The headline, and a second part that the design sets differently. */
  title: string;
  title2: string;
  text: string;
  cta: string;
  /** The quieter second action beside the main button. */
  cta2?: string;
  links: string[];
  facts: [string, string][];
  photos: { hero: string; room: string };
  /** Small status line above the headline. */
  chip?: string;
  /** Text set around the rotating round badge. */
  badge?: string;
  /** A small card floating over the photo. */
  float?: [string, string];
  sticker?: string;
  /** Words for the moving strip under the hero. */
  ticker?: string[];
  menu: {
    heading: string;
    note: string;
    style: "courses" | "rows" | "cards";
    /** `pos` picks which part of the hero photo a card shows. */
    items: { name: string; price: string; pos?: string }[];
  };
  lower: {
    style: "split" | "bento" | "events";
    kind: "rooms" | "ordering" | "hours" | "booking";
    heading: string;
    text: string;
    /** Bento only: the opening hours, set large. */
    big?: string;
  };
  /** For the panel beside the preview. */
  brief: string;
  built: string[];
  pkg: PackageId;
};

export const sites: Site[] = [
  {
    id: "aurelia",
    name: "Aurelia",
    kind: "Fine dining",
    url: "aurelia.preview",
    concept: true,
    theme: "noir",
    nav: "split",
    hero: "frame",
    title: "A table worth",
    title2: "the evening",
    text: "Seasonal tasting menus in the old town. Open Tuesday to Sunday, from six.",
    cta: "Reserve a table",
    links: ["Menu", "Private dining", "Our story"],
    facts: [
      ["Hours", "Tue to Sun, 6 pm to 11 pm"],
      ["Find us", "14 Mill Lane, Old Town"],
      ["Reservations", "Online, up to 60 days ahead"],
    ],
    photos: { hero: "site-fine.webp", room: "suite-reservations.webp" },
    badge: "Reserve a table • Reserve a table • ",
    menu: {
      heading: "Tasting menu, spring",
      note: "Six courses, changed with the market. Wine pairing by the glass.",
      style: "courses",
      items: [
        { name: "Charred leek, brown butter, hazelnut", price: "14" },
        { name: "Hand-cut tagliatelle, wild garlic", price: "19" },
        { name: "Sea bass, fennel, saffron broth", price: "29" },
        { name: "Roast duck breast, cherry, endive", price: "32" },
        { name: "Aged cheddar, quince, rye", price: "12" },
        { name: "Dark chocolate, olive oil, sea salt", price: "11" },
      ],
    },
    lower: {
      style: "split",
      kind: "rooms",
      heading: "Private dining",
      text: "Thirty-two seats, an open kitchen and a cellar of small growers. Take a room for the evening.",
    },
    brief:
      "A quiet, dark website for an evening-only restaurant. A full-screen photograph, a thin gold frame and a booking bar that sits over the first screen, so a guest can reserve without scrolling.",
    built: [
      "Booking bar on the first screen",
      "Seasonal tasting menu pages",
      "Private dining enquiries",
      "Gift vouchers",
    ],
    pkg: "booking",
  },
  {
    id: "brasa",
    name: "Brasa",
    kind: "Wood-fire grill",
    url: "brasa.preview",
    concept: true,
    theme: "smoke",
    nav: "bar",
    hero: "poster",
    title: "Cooked",
    title2: "over fire",
    text: "Steaks, whole fish and vegetables off a wood grill. Order for pickup, or book a seat at the counter.",
    cta: "Order online",
    cta2: "Book the counter",
    links: ["Menu", "Order", "Book", "Find us"],
    facts: [
      ["Hours", "Daily, noon to midnight"],
      ["Find us", "8 Foundry Street"],
      ["Pickup", "Ready in 25 minutes"],
    ],
    photos: { hero: "rush-kitchen-fire.webp", room: "edge-the-pass.webp" },
    chip: "Grill is lit, open until midnight",
    ticker: ["Wood fire only", "Open till midnight", "Order for pickup", "Counter seats"],
    menu: {
      heading: "Off the grill",
      note: "Everything is cooked to order over oak and charcoal.",
      style: "rows",
      items: [
        { name: "Flank steak", price: "24" },
        { name: "Half chicken", price: "17", pos: "78% 40%" },
        { name: "Whole sea bream", price: "26" },
        { name: "Charred greens", price: "11" },
        { name: "Smoked potatoes", price: "7" },
      ],
    },
    lower: {
      style: "split",
      kind: "ordering",
      heading: "Order ahead",
      text: "Choose a pickup time, pay online and collect from the counter. The grill starts when you order, not before.",
    },
    brief:
      "Poster-size type laid over one photograph of the fire, with the second line drawn in outline. The menu is a list of big rows, and the order button is never more than a thumb away.",
    built: [
      "Online ordering for pickup and delivery",
      "Card and UPI payments",
      "Order alerts for the kitchen",
      "Menu the owner edits",
    ],
    pkg: "ordering",
  },
  {
    id: "daybreak",
    name: "Daybreak",
    kind: "Brunch café",
    url: "daybreak.preview",
    concept: true,
    theme: "cream",
    nav: "pill",
    hero: "arch",
    title: "Brunch,",
    title2: "all day",
    text: "Waffles, eggs and good coffee from eight. Walk in, or save a table for the weekend.",
    cta: "See the menu",
    cta2: "Save a table",
    links: ["Menu", "Visit", "Catering"],
    facts: [
      ["Hours", "Every day, 8 am to 4 pm"],
      ["Find us", "22 Garden Row"],
      ["Good to know", "Dogs and laptops welcome"],
    ],
    photos: { hero: "site-brunch.webp", room: "site-loft.webp" },
    chip: "Open today until 4 pm",
    badge: "All day brunch • All day brunch • ",
    float: ["Today's special", "Buttermilk waffles, berries"],
    menu: {
      heading: "From the kitchen",
      note: "Made fresh every morning.",
      style: "cards",
      items: [
        { name: "Buttermilk waffles, berries", price: "11", pos: "42% 46%" },
        { name: "Eggs, greens, sourdough", price: "12", pos: "12% 78%" },
        { name: "Baked shakshuka", price: "12", pos: "42% 8%" },
      ],
    },
    lower: {
      style: "bento",
      kind: "hours",
      heading: "Come by",
      text: "A bright room with long tables, a counter for takeaway coffee and space for a pushchair.",
      big: "8 – 4",
    },
    brief:
      "Soft and warm, with an arched photograph, a floating menu bar and a tiled block for hours and directions. A café owner can run it alone.",
    built: [
      "Photo menu with dietary labels",
      "Opening hours and map",
      "Instagram gallery",
      "Click to call and WhatsApp",
    ],
    pkg: "menu",
  },
  {
    id: "griddle",
    name: "Griddle Lane",
    kind: "Burger bar",
    url: "griddlelane.preview",
    concept: true,
    theme: "bold",
    nav: "bar",
    hero: "brutal",
    title: "Smashed, stacked,",
    title2: "sorted",
    text: "Smash burgers and loaded fries, ready in fifteen minutes. Order ahead and skip the queue.",
    cta: "Order now",
    cta2: "See the deals",
    links: ["Menu", "Order", "Locations", "Deals"],
    facts: [
      ["Hours", "Daily, 11 am to 1 am"],
      ["Locations", "Three branches in the city"],
      ["Pickup", "Ready in 15 minutes"],
    ],
    photos: { hero: "site-burgers.webp", room: "site-dining-room.webp" },
    sticker: "Ready in 15 min",
    ticker: ["Order ahead", "Skip the queue", "Three branches", "Open till 1 am"],
    menu: {
      heading: "The menu",
      note: "Pick a burger, add a side, done.",
      style: "cards",
      items: [
        { name: "Classic double smash", price: "9", pos: "84% 24%" },
        { name: "Loaded fries, house sauce", price: "6", pos: "34% 16%" },
        { name: "Chicken wings, hot honey", price: "8", pos: "78% 82%" },
      ],
    },
    lower: {
      style: "split",
      kind: "ordering",
      heading: "Skip the queue",
      text: "Build your order, add a deal and pick a branch. It is on the grill before you leave the house.",
    },
    brief:
      "Thick lines, hard shadows and type you can read from across the street. Built for ordering: big food photos, short words, and a combo builder that raises the order value.",
    built: [
      "Order ahead with pickup times",
      "Combo and add-on builder",
      "Promo codes",
      "Branch finder",
    ],
    pkg: "ordering",
  },
  {
    id: "nocturne",
    name: "Nocturne",
    kind: "Cocktail bar",
    url: "nocturne.preview",
    concept: true,
    theme: "lounge",
    nav: "pill",
    hero: "outline",
    title: "Open late,",
    title2: "poured slow",
    text: "Classic cocktails, small plates and a DJ from Thursday to Saturday.",
    cta: "Book a booth",
    cta2: "See the drinks",
    links: ["Drinks", "Events", "Booths", "Private hire"],
    facts: [
      ["Hours", "Wed to Sun, 6 pm to 2 am"],
      ["Find us", "Under the arches, Canal Side"],
      ["Booths", "Groups of four to ten"],
    ],
    photos: { hero: "site-bar.webp", room: "suite-found.webp" },
    float: ["Tonight", "Vinyl night, from 8 pm"],
    menu: {
      heading: "Signatures",
      note: "Stirred, not rushed.",
      style: "rows",
      items: [
        { name: "Smoked old fashioned", price: "13" },
        { name: "Yuzu highball", price: "11", pos: "50% 55%" },
        { name: "Espresso martini", price: "12" },
        { name: "Clarified milk punch", price: "13" },
        { name: "Garden spritz, no alcohol", price: "8" },
      ],
    },
    lower: {
      style: "events",
      kind: "booking",
      heading: "This week",
      text: "Three nights of music, and the terrace stays open until the last table leaves.",
    },
    brief:
      "A late-night mood from the first screen: a glass menu bar over the photograph and a headline half solid, half outline. Events and booth booking sit above the drinks list, because that is what brings a group in.",
    built: [
      "Booth and group booking",
      "Events calendar",
      "Drinks and small-plates menu",
      "Private hire enquiries",
    ],
    pkg: "booking",
  },
  {
    id: "marea",
    name: "Marea",
    kind: "Seaside kitchen",
    url: "marea.preview",
    concept: true,
    theme: "coast",
    nav: "bar",
    hero: "collage",
    title: "Lunch with",
    title2: "the tide",
    text: "Grilled fish, cold wine and a terrace over the bay. Open every day from noon.",
    cta: "Reserve the terrace",
    cta2: "View the menu",
    links: ["Menu", "Terrace", "Weddings", "Contact"],
    facts: [
      ["Hours", "Daily, noon to 10 pm"],
      ["Find us", "Harbour Road, by the pier"],
      ["Languages", "English and Italian"],
    ],
    photos: { hero: "site-terrace.webp", room: "site-white-room.webp" },
    chip: "Terrace open today",
    badge: "Book the terrace • Book the terrace • ",
    menu: {
      heading: "Today's catch",
      note: "Landed this morning, on the grill by noon.",
      style: "courses",
      items: [
        { name: "Grilled octopus, lemon, oregano", price: "18" },
        { name: "Whole sea bream, herbs", price: "27" },
        { name: "Linguine, clams, chilli", price: "19" },
        { name: "Tomato salad, capers", price: "9" },
        { name: "Fried courgette flowers", price: "10" },
        { name: "Lemon tart", price: "8" },
      ],
    },
    lower: {
      style: "bento",
      kind: "booking",
      heading: "Inside or out",
      text: "Choose the terrace or the dining room when you book. We hold terrace tables for fifteen minutes.",
      big: "12 – 10",
    },
    brief:
      "Light, airy and bilingual, for a seaside restaurant that lives on its view. Two overlapping photographs open the page, and guests choose the terrace or the dining room when they book.",
    built: [
      "Table booking by area",
      "Seasonal menu",
      "Two languages",
      "Wedding and event enquiries",
    ],
    pkg: "booking",
  },
];
