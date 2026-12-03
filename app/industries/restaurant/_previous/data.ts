// Content for /industries/restaurant.
// The page sells one thing: websites for restaurants, designed and built by
// Kodion. Edit copy here; the components only lay it out.

export const IMG = "/images/restaurant";

export const hero = {
  title: "Restaurant websites that fill your tables",
  description:
    "We design and build websites for restaurants, cafés, bars and cloud kitchens. Your menu, table booking and online ordering in one place, on your own domain.",
  // Both figures are the ones already published on /industries/food-restaurant.
  facts: [
    { value: "20+", label: "Restaurants served" },
    { value: "4.9", label: "Average client rating" },
  ],
};

export const intro = {
  lead: "Before anyone tastes your food, they see your website. In a few seconds on a phone, they decide whether tonight's table is yours.",
  body: "Kodion Softwares builds websites for food businesses, and only what a restaurant needs goes in: a menu that is easy to read, a way to book, a way to order, and photographs that make people hungry. From a single café to a group with many branches, the job is the same. Turn a visitor into a guest.",
  audiences: [
    { who: "Restaurants and fine dining", need: "booking and private dining" },
    { who: "Cafés and bakeries", need: "menu, hours and location" },
    { who: "Bars and lounges", need: "events and reservations" },
    { who: "Cloud kitchens and takeaways", need: "direct online ordering" },
    { who: "Multi-location groups", need: "one website, every branch" },
  ],
};

/** What a guest does on the website, in order. One phone screen per step. */
export const steps = [
  {
    title: "Finds you on Google",
    desc: "Your website shows up with opening hours, the menu and a booking link when someone nearby searches for a place to eat.",
  },
  {
    title: "Reads the menu",
    desc: "A real menu page with photos and dietary filters. No PDF to pinch and zoom.",
  },
  {
    title: "Books a table",
    desc: "Guests, day and time in three taps. You both get a confirmation straight away.",
  },
  {
    title: "Orders online",
    desc: "Pickup or delivery, paid on your own website and sent straight to your kitchen.",
  },
  {
    title: "Comes back",
    desc: "Confirmations, reminders and offers turn a first visit into a regular.",
  },
];

export const suite = [
  {
    title: "A menu people can read",
    desc: "Your full menu as real pages, not a PDF. Photos, prices, dietary and allergen labels, with sections for lunch, dinner and drinks. It loads fast on a phone, and Google can read every dish.",
    img: "suite-ordering.webp",
    alt: "Guests sharing brunch plates at a round restaurant table, seen from above",
  },
  {
    title: "Table booking",
    desc: "Guests choose a date, a time and a party size, and get an instant confirmation. You see every booking in one list, set your own time slots and close the nights that are already full.",
    img: "suite-reservations.webp",
    alt: "A dining room set for service, with round tables and dark wood screens",
  },
  {
    title: "Online ordering",
    desc: "Pickup and delivery orders taken on your own website and paid online. Orders reach your kitchen straight away, and the customer stays yours instead of an aggregator's.",
    img: "suite-loyalty.webp",
    alt: "A guest enjoying a meal with friends at a busy restaurant table",
  },
  {
    title: "Found on Google",
    desc: "Local search set up from day one: your Google Business Profile, map listing, opening hours and menu markup, so you appear when someone nearby looks for somewhere to eat.",
    img: "suite-found.webp",
    alt: "A full restaurant terrace under lit umbrellas at night, seen from the street",
  },
  {
    title: "Your story, your food",
    desc: "Layouts built around your own photography: the room, the kitchen, the plates. If you have no photos yet, we guide the shoot, so the website looks like your restaurant and nobody else's.",
    img: "suite-kitchen.webp",
    alt: "A chef plating dishes under copper heat lamps at the pass",
  },
  {
    title: "Easy to update",
    desc: "Change a dish, a price or your holiday hours yourself in a minute, from your phone. Day-to-day changes never need a developer.",
    img: "site-dining-room.webp",
    alt: "A bright bistro dining room with red banquettes and bentwood chairs",
  },
];

export const pages = [
  "Menu",
  "Reservations",
  "Online ordering",
  "Private dining",
  "Events",
  "Gift cards",
  "Gallery",
  "Catering",
  "Locations",
];

export const process = [
  {
    title: "Discovery",
    desc: "We learn your restaurant: the menu, the guests, the busy nights, and what the website has to do for you.",
    get: "A page plan and a fixed price",
  },
  {
    title: "Design",
    desc: "We design the homepage and the menu around your brand and photos. You review it on your own phone before anything is built.",
    get: "A design to approve, desktop and mobile",
  },
  {
    title: "Development",
    desc: "We build the website, add your full menu, and connect booking, ordering and payments.",
    get: "A private link to the working website",
  },
  {
    title: "Testing and QA",
    desc: "Every page is checked on real phones, tablets and laptops: speed, booking and payment from start to finish.",
    get: "A tested website, ready to launch",
  },
  {
    title: "Launch and support",
    desc: "We connect your domain, set up Google and show your team how to update the menu. Then we stay on for support.",
    get: "A live website and a team on call",
  },
];

/**
 * Built into every website we make, whichever package is chosen. Shown as its
 * own section, and as the first line on every package.
 */
export const included = [
  {
    title: "Custom design",
    desc: "Designed around your restaurant's brand, menu and photos. Never a stock template.",
  },
  {
    title: "Mobile-first",
    desc: "Built for the phone first, and right on every screen after it.",
  },
  {
    title: "Fast loading",
    desc: "Light images and clean code, so the menu is open before a hungry guest gives up.",
  },
  {
    title: "SEO-ready",
    desc: "Clear page structure, meta tags and a sitemap, so Google can read every page.",
  },
  {
    title: "AI-search ready",
    desc: "Structured so ChatGPT, Perplexity and Google's AI answers can read your menu and hours.",
  },
  {
    title: "Easy to edit",
    desc: "Change text, photos, dishes and prices yourself. No code.",
  },
  {
    title: "Working forms",
    desc: "Every enquiry and booking request lands straight in your inbox.",
  },
  {
    title: "Analytics",
    desc: "See how many people visit, and what they tap, from day one.",
  },
];

export type PackageId = "menu" | "booking" | "ordering";

/**
 * The three packages, with their prices.
 *
 * TO CHANGE A PRICE OR A DELIVERY TIME, edit `price` or `live` here. The
 * tickets, the comparison table and the two FAQ answers all read from this.
 *
 * Each package keeps everything from the one before it, so `items` lists only
 * what that package adds.
 */
export const packages: {
  id: PackageId;
  name: string;
  /** Column heading in the comparison table. */
  short: string;
  price: string;
  /** How the price is charged. */
  terms: string;
  /** Completes the sentence "Live in ...". */
  live: string;
  pages: string;
  rounds: string;
  /** Completes the sentence "For ...". */
  forWho: string;
  line: string;
  /** A short recommendation shown on the ticket. Optional. */
  tag?: string;
  items: string[];
}[] = [
  {
    id: "menu",
    name: "The Menu Site",
    short: "Menu",
    price: "$299",
    terms: "one-time",
    live: "about 1 week",
    pages: "Up to 5 pages",
    rounds: "1 revision round",
    forWho: "cafés, bakeries and new restaurants",
    line: "Everything a guest needs before they visit.",
    items: [
      "Photo menu with dietary labels",
      "Opening hours, map and directions",
      "Click to call and WhatsApp",
      "Photo gallery",
      "Links to Instagram and delivery apps",
      "Google Business Profile setup",
    ],
  },
  {
    id: "booking",
    name: "The Booking Site",
    short: "Booking",
    price: "$599",
    terms: "one-time",
    live: "about 2 weeks",
    pages: "Up to 8 pages",
    rounds: "2 revision rounds",
    forWho: "restaurants, bars and fine dining",
    line: "Fill the room without answering the phone.",
    tag: "Best for most restaurants",
    items: [
      "Table booking with instant confirmation",
      "Booking list and time slots you control",
      "Email reminders for guests",
      "Private dining and event enquiries",
      "Guest reviews on the website",
    ],
  },
  {
    id: "ordering",
    name: "The Ordering Site",
    short: "Ordering",
    price: "$999",
    terms: "one-time",
    live: "3 to 4 weeks",
    pages: "Up to 10 pages",
    rounds: "3 revision rounds",
    forWho: "takeaways, cloud kitchens and groups",
    line: "Take orders on your own website.",
    items: [
      "Online ordering for pickup and delivery",
      "Card, UPI and wallet payments",
      "Order alerts for the kitchen",
      "Promo codes and offers",
      "Menu and stock you manage yourself",
    ],
  },
];

export const extras = [
  "Extra languages",
  "Gift cards",
  "Loyalty and rewards",
  "Multiple locations",
  "Blog and news",
  "Photo shoot direction",
];

export const edge = {
  title: "Why restaurants choose Kodion",
  body: "A restaurant website has one job: turn a visitor into a guest. Every decision we make, from load time to the size of the booking button, serves that.",
  points: {
    speed: "Built to Google's Core Web Vitals targets, so it is fast on a phone",
    domain: "Menu, booking and ordering together, on your own domain",
    tools: "Connected to the tools you already use",
    google: "Set up for Google search from day one",
    team: "One team from the first sketch to long after launch",
    edit: "You change the menu yourself, in a minute",
  },
  tools: ["Google Maps", "WhatsApp", "Stripe", "Razorpay", "Instagram"],
};

export const faqItems = [
  {
    question: "How much does a restaurant website cost?",
    answer: `${packages.map((p) => `${p.name} is ${p.price}`).join(", ")}. Each is a ${packages[0].terms} price for the finished website, with everything listed on its ticket. Extras such as more languages or gift cards are quoted separately, before any work starts.`,
  },
  {
    question: "How long does it take to build?",
    answer: `${packages.map((p) => `${p.name} is live in ${p.live}`).join(", ")}. The clock starts when we have your menu, photos and logo. You get the exact dates before any work starts.`,
  },
  {
    question: "Can I update the menu and prices myself?",
    answer:
      "Yes. You can change dishes, prices, photos and opening hours yourself from a simple admin screen, on your phone or laptop. We show your team how at launch.",
  },
  {
    question: "I already have a website. Can you redesign it?",
    answer:
      "Yes. We redesign your current website, keep your domain and move your content across, so guests and Google still find you at the same address.",
  },
  {
    question: "Can guests order directly, without Swiggy or Zomato?",
    answer:
      "Yes. We add ordering to your own website, so orders and payments come straight to you. You can keep your aggregator listings as well and link to them from the site.",
  },
  {
    question: "Do you handle the domain, hosting and support?",
    answer:
      "Yes. We help you register the domain, set up hosting and business email, and stay available for support and changes after launch.",
  },
];

export const contact = {
  title: "Tell us about your restaurant",
  text: "Share a few details and we reply within 24 hours with a plan and a timeline. The first consultation is free.",
};
