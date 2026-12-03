/**
 * The nine demo websites shown on the page, in the order of the demo buttons.
 * The text here fills the detail view of each demo. Its screenshots are in
 * public/images/restaurant/landing/ as <key>-desktop.jpg, <key>-m-home.jpg,
 * <key>-m-menu.jpg and <key>-m-form.jpg.
 */
export type Demo = {
  name: string;
  /** Kind of restaurant. */
  cat: string;
  line: string;
  /** Address shown in the browser bar of the demo. */
  url: string;
  /** Colours of the detail view. */
  tint: string;
  dark: string;
  pop: string;
  /** Name and description of the third phone screen. */
  third: string;
  thirdDesc: string;
  /** Heading and text of the "tap to call" style feature. */
  tapT: string;
  tapD: string;
  /** Three features: [title, description]. */
  feats: [string, string][];
  /**
   * A real rating for this site, shown with stars on its card: the score out
   * of 5 and where it comes from (e.g. "Google reviews"). Leave it out until
   * there is a real one; the card then shows no stars.
   */
  rating?: { score: number; source: string };
};

export const DEMOS = {
  thai: {
    name: "Nine Lanterns",
    cat: "Thai restaurant",
    line: "Pickup orders, a menu with allergen filters, and a catering enquiry form.",
    url: "ninelanterns.kodionsoftwares.com",
    tint: "#FFE7B3",
    dark: "#0C3A40",
    pop: "#FFC93C",
    third: "Order",
    thirdDesc: "Pickup time, spice level and allergy notes.",
    tapT: "Order in three taps",
    tapD: "Pick a dish, choose a pickup time, pay. No app to download and no account to create.",
    feats: [
      ["Order for pickup", "Customers order and pay in under a minute. The kitchen gets an alert."],
      ["Menu with allergen filters", "Every dish shows dietary tags. Customers filter in one tap."],
      ["Catering enquiries", "A 30-second form, so party orders reach you even during service."],
    ],
  },
  pizza: {
    name: "Brick & Basil",
    cat: "Pizzeria",
    line: "Collection and delivery orders, base options on every pizza, and party bookings.",
    url: "brickandbasil.kodionsoftwares.com",
    tint: "#FFD9C2",
    dark: "#2A1A12",
    pop: "#FFB38A",
    third: "Order",
    thirdDesc: "Base, pickup or delivery, and kitchen notes.",
    tapT: "Order in three taps",
    tapD: "Pick a dish, choose a pickup time, pay. No app to download and no account to create.",
    feats: [
      ["Collection and delivery orders", "Customers choose pickup or delivery and pay online."],
      ["Base options", "Classic, thin or gluten-free, chosen on the order page."],
      ["Party bookings", "Groups book tables and pizza packages in one form."],
    ],
  },
  sushi: {
    name: "Koi & Rice",
    cat: "Sushi bar",
    line: "Counter reservations in three taps, omakase booking, and a takeaway menu.",
    url: "koiandrice.kodionsoftwares.com",
    tint: "#D5DEE8",
    dark: "#0F1720",
    pop: "#FF7A59",
    third: "Reserve",
    thirdDesc: "Guests, date, time and seating on one screen.",
    tapT: "Booked in three taps",
    tapD: "Choose guests, date and time. No phone call and no account to create.",
    feats: [
      ["Seat reservations", "Counter or table, booked in three taps with no phone call."],
      ["Omakase booking", "Guests add the tasting menu when they reserve."],
      ["Takeaway menu", "A clear menu for collection orders, with dietary tags."],
    ],
  },
  bake: {
    name: "Crumb & Kettle",
    cat: "Bakery & café",
    line: "Cake pre-orders with online payment, daily bakes, and hours that stay up to date.",
    url: "crumbandkettle.kodionsoftwares.com",
    tint: "#DDE8D6",
    dark: "#35241A",
    pop: "#F3C9A8",
    third: "Pre-order",
    thirdDesc: "Size, collection day and a message on the cake.",
    tapT: "Pre-ordered in three taps",
    tapD: "Choose a size, a day and a message. Paid online, ready to collect.",
    feats: [
      ["Cake pre-orders", "Size, date and message chosen online and paid up front."],
      ["Daily bakes", "Today's specials updated in seconds from a phone."],
      ["Opening hours", "Shown clearly on every page, easy to change yourself."],
    ],
  },
  indian: {
    name: "Saffron Tiffin",
    cat: "Indian restaurant",
    line: "Online ordering with spice levels, a full menu, and catering enquiries.",
    url: "saffrontiffin.kodionsoftwares.com",
    tint: "#F6D7B0",
    dark: "#4A0E1F",
    pop: "#F5A623",
    third: "Order",
    thirdDesc: "Spice level, pickup time and kitchen notes.",
    tapT: "Order in three taps",
    tapD: "Pick a dish, choose a pickup time, pay. No app to download and no account to create.",
    feats: [
      ["Online ordering", "Dine in, collect or delivery, with payment online."],
      ["Spice levels on every dish", "Customers pick mild, medium or hot before they order."],
      ["Catering enquiries", "Event and party orders arrive as a simple form."],
    ],
  },
  grill: {
    name: "Coal & Clove",
    cat: "Steak & grill house",
    line: "Table bookings in three taps, sharing platters, and private event enquiries.",
    url: "coalandclove.kodionsoftwares.com",
    tint: "#FFD3BA",
    dark: "#131110",
    pop: "#FF6A1A",
    third: "Booking",
    thirdDesc: "Guests, date, time and occasion on one screen.",
    tapT: "Booked in three taps",
    tapD: "Choose guests, date and time. No phone call and no account to create.",
    feats: [
      ["Table booking", "Guests pick party size, date and time in three taps."],
      ["Sharing platters", "Platters can be added to a booking, ready when guests sit."],
      ["Private events", "Enquiries for group nights and private hire."],
    ],
  },
  tacos: {
    name: "Taco Luna",
    cat: "Mexican & tacos",
    line: "Order-ahead pickup, salsa options, and catering for events.",
    url: "tacoluna.kodionsoftwares.com",
    tint: "#FFE9A8",
    dark: "#1B1B3A",
    pop: "#FFD23F",
    third: "Order",
    thirdDesc: "Pickup time, salsa heat and kitchen notes.",
    tapT: "Order in three taps",
    tapD: "Pick a dish, choose a pickup time, pay. No app to download and no account to create.",
    feats: [
      ["Order ahead", "Customers order on the way and skip the queue."],
      ["Salsa and heat options", "Chosen on the order page, so the kitchen gets it right."],
      ["Event catering", "Taco bars for parties and offices, booked online."],
    ],
  },
  bowls: {
    name: "Green Fork",
    cat: "Healthy bowls & salads",
    line: "Build-your-own bowls, calories and allergens on every item, and weekly meal plans.",
    url: "greenfork.kodionsoftwares.com",
    tint: "#DCEFD2",
    dark: "#17301C",
    pop: "#9BE08A",
    third: "Order",
    thirdDesc: "Dressing, pickup time and kitchen notes.",
    tapT: "Order in three taps",
    tapD: "Pick a dish, choose a pickup time, pay. No app to download and no account to create.",
    feats: [
      ["Build a bowl", "Base, protein and toppings chosen step by step."],
      ["Calories and allergens shown", "Every item lists them, so customers decide faster."],
      ["Weekly meal plans", "Five lunches a week, collected or delivered."],
    ],
  },
  gelato: {
    name: "Scoop Theory",
    cat: "Ice cream & desserts",
    line: "Ice-cream cake orders, today's flavours, and party bookings.",
    url: "scooptheory.kodionsoftwares.com",
    tint: "#FFD6E2",
    dark: "#4A1D3A",
    pop: "#FF9DB5",
    third: "Cake order",
    thirdDesc: "Size, collection day and a message on the cake.",
    tapT: "Pre-ordered in three taps",
    tapD: "Choose a size, a day and a message. Paid online, ready to collect.",
    feats: [
      ["Cake orders", "Ice-cream cakes ordered with size, date and message."],
      ["Daily flavours", "Today's flavours updated from a phone each morning."],
      ["Party bookings", "Birthday tables and dessert packages booked online."],
    ],
  },
} satisfies Record<string, Demo>;

export type DemoKey = keyof typeof DEMOS;

export const DEMO_KEYS = Object.keys(DEMOS) as DemoKey[];

/** Where a demo's screenshots live. */
export const DEMO_IMAGES = "/images/restaurant/landing/";

/**
 * The questions and answers in the FAQ. Used for the search-engine data in
 * page.tsx; the visible text is in markup.ts. Keep the two the same.
 */
export const faq = [
  {
    question: "How much does a restaurant website cost?",
    answer: "Our restaurant websites start from $349. Online ordering adds from $149. You get one fixed quote before any work begins.",
  },
  {
    question: "How long does it take to build a restaurant website?",
    answer: "Your free demo homepage is ready in 48 hours. A full website is usually live in 7 to 10 days.",
  },
  {
    question: "Do I need a website if I am already on delivery apps?",
    answer: "Keep the apps. A website lets your regulars order direct, so you keep the commission on those orders.",
  },
  {
    question: "Can customers order food directly from my website?",
    answer: "Yes. We add direct online ordering with card payments, so orders reach your kitchen without app commission.",
  },
  {
    question: "Will my restaurant show up on Google and ChatGPT?",
    answer: "We build every site so search engines and AI assistants can read your menu, hours and location, and we link it to your Google Business Profile. Nobody can promise a ranking, but this gives you the best chance.",
  },
  {
    question: "Can I update my menu and prices myself?",
    answer: "Yes. We show you how. Or message us and we update it for you on the Care plan.",
  },
  {
    question: "Is the demo homepage really free?",
    answer: "Yes. No card and no contract. If you don't like it, that is the end of it.",
  },
  {
    question: "Do you build websites for cafés, takeaways and bakeries?",
    answer: "Yes. Cafés, takeaways, bakeries, food trucks, bars and cloud kitchens.",
  },
];
