/**
 * ============================================================
 *  DAJE WEBSITE  -  OWNER EDIT GUIDE
 * ============================================================
 *
 * Hello! This is the ONE file that controls most of the
 * website's content. Make a change here, save, and the site
 * updates everywhere automatically.
 *
 * COMMON CHANGES  -  jump to the matching section below:
 *
 *   Change phone, address, email .......... CONTACT
 *   Change hours / mark a day as closed ... HOURS
 *   Turn on a holiday banner .............. HOLIDAY BANNER
 *     (just set `enabled: true`)
 *   Change a price ........................ FOCACCIA / DOLCI / BREAD
 *   Add a new menu item ................... copy a row in the same
 *                                           section and edit the new row
 *   Replace a photo ....................... drop a new file with the
 *                                           same name in /public/photos/
 *   Update the owner story ................ OWNERS
 *   Update an FAQ answer .................. FAQS
 *   Rotate "Customer Favorites" tiles ..... CUSTOMER FAVORITES
 *   Edit a bundle deal .................... BUNDLES
 *
 * RULES OF THUMB
 *   - Keep the quotes "like this" and the commas at the end of
 *     each line. They matter.
 *   - A single missing quote or comma will stop the website
 *     from publishing. If a deploy fails, look at the last
 *     thing you edited.
 *   - Prices are plain numbers, no dollar sign:
 *       price: 7.5     (correct)
 *       price: "$7.50" (broken)
 *   - To temporarily hide a menu item without deleting it,
 *     put `// ` at the start of its line. That turns it into
 *     a comment the website will ignore.
 *
 * ============================================================
 */

import { orderTimingRules } from "./order-rules";

export type MenuCategory = "focaccia" | "dolci" | "breads" | "special";

export type FocacciaSize = {
  id: string;
  label: string;
  serves: string;
  slices: string;
  price: number;
};

export type ProductOption = {
  id: string;
  label: string;
  price?: number;
};

export type MenuItem = {
  id: string;
  name: string;
  notes: string;
  price?: number;
  regularPrice?: number;
  tag?: string;
  category?: string;
  featured?: boolean;
  noticeDays?: number;
  bulkQty?: number;
  bulkBusinessDays?: number;
  options?: ProductOption[];
  choiceLabel?: string;
  defaultOptionId?: string;
  image: string;
  imageAlt: string;
};

export type RevenueFeature = {
  id: string;
  title: string;
  label: string;
  copy: string;
  cta: string;
  href: string;
  image: string;
};

export type MenuVisual = {
  label: string;
  title: string;
  copy: string;
  image: string;
};

// ============================================================
//  CONTACT
//  Change phone, address, or email here ONCE. Every page on
//  the site will pick up the new value automatically.
// ============================================================

export const contact = {
  address: "26 Park St.",
  city: "Medfield",
  state: "MA",
  zip: "02052",
  email: "management@dajemedfield.com",
  // Number customers can CALL during open hours:
  phone: "508-810-7292",
  // Number customers TEXT to start a pre-order:
  preorderText: "508-623-8080",
  // The preorderText number with the country code, for SMS links.
  // If preorderText changes, update this too (just add +1 and remove dashes).
  preorderSms: "+15086238080",
  lat: 42.1876,
  lng: -71.3068,
  instagram: "https://instagram.com/daje.medfield",
};

// ============================================================
//  BRAND
//  Slogan and short slogan shown around the site.
// ============================================================

export const brand = {
  name: "Daje Medfield",
  slogan: "Crafted by hand. Rooted in Italy.",
  shortSlogan: "Crafted by hand. Rooted in Italy",
};

// ============================================================
//  HOURS
//  Edit the opening and closing times below.
//
//  Use 24-hour HH:MM format:
//    "06:00" = 6:00 AM
//    "16:00" = 4:00 PM
//    "16:30" = 4:30 PM
//
//  To mark a day as CLOSED, set both opens and closes to null
//  (no quotes around the word null).
//
//  The "6:00 AM - 4:00 PM" label that customers see and the
//  Google opening-hours data are both generated automatically
//  from the times below - you only edit ONE place.
// ============================================================

type RawHour = { day: string; opens: string | null; closes: string | null };

const rawHours: RawHour[] = [
  { day: "Monday",    opens: null,    closes: null    },
  { day: "Tuesday",   opens: "06:00", closes: "16:00" },
  { day: "Wednesday", opens: "06:00", closes: "16:00" },
  { day: "Thursday",  opens: "06:00", closes: "16:00" },
  { day: "Friday",    opens: "06:00", closes: "16:00" },
  { day: "Saturday",  opens: "08:00", closes: "14:00" },
  { day: "Sunday",    opens: "08:00", closes: "14:00" },
];

function format12h(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0
    ? `${hour12}:00 ${period}`
    : `${hour12}:${String(m).padStart(2, "0")} ${period}`;
}

export function formatHourLabel(opens: string | null, closes: string | null): string {
  if (!opens || !closes) return "Closed";
  return `${format12h(opens)} - ${format12h(closes)}`;
}

export const hours = rawHours.map((h) => ({
  ...h,
  label: formatHourLabel(h.opens, h.closes),
}));

// ============================================================
//  NEIGHBORS
//  Nearby towns Daje serves. Shown in the footer and used in
//  the Google Business "areaServed" data.
// ============================================================

export const neighbors = [
  "Medfield",
  "Dover",
  "Sherborn",
  "Walpole",
  "Millis",
  "Norfolk",
  "Westwood",
  "Needham",
  "Wellesley",
];

// ============================================================
//  ORDERING RULES
//  Plain-English explanations shown on the order page.
//  Phone numbers below are filled in automatically from CONTACT.
// ============================================================

export const orderingRules = {
  walkIns:
    "Walk-ins are welcome for fresh bakery case items, but Daje bakes in limited batches and the menu can shift with the day. Pre-order when you need to guarantee a specific item, quantity, flavor, or pickup time.",
  special: `Menu items and ingredients may change based on seasonal availability, supplier changes, or recipe updates. Kindly call us at ${contact.phone} for more information. Special orders must be placed at least 5 days before the pickup date.`,
  croissants: "Croissant orders of 6 or more are made to order and require 3 business days' advance notice.",
  payment:
    "Pre-orders are confirmed by PAYMENT only. The website prepares the request and text draft; Daje confirms final availability, total, timing, and payment before baking.",
};

// ============================================================
//  FOCACCIA SIZES
//  Three sizes the customer can pick on the order page.
// ============================================================

export const focacciaSizes: FocacciaSize[] = [
  { id: "regular", label: "Regular", serves: "4-6", slices: "6 squares or 4 rectangles", price: 7 },
  { id: "large", label: "Large", serves: "10-12", slices: "12 squares or 6 rectangles", price: 16.5 },
  { id: "sheet", label: "Full Sheet", serves: "20-22", slices: "24 squares or 12 rectangles", price: 33 },
];

// ============================================================
//  PHOTO SHORTCUTS
//  Names for the photos in /public/photos/ so the menu rows
//  below stay short. To swap a photo, replace the file in
//  /public/photos/ with the same name - or change the path here.
//
//  Every photo below is a real Daje shot of the actual product.
//  Pair the right photo with the right product. If you add a new
//  focaccia flavor and the closest match is a different family,
//  reuse the family shot (e.g. all salumi share a panino photo).
// ============================================================

// Heroes & sections
const IMG_HERO_ROSSA       = "/photos/p-hero-rossa.jpg";        // hero: rossa close-up
const IMG_FOCACCIA_STACK   = "/photos/p-focaccia-stack.jpg";    // counter stack of focaccia
const IMG_ANTIPASTO        = "/photos/p-antipasto-board.jpg";   // antipasto board
const IMG_STOREFRONT       = "/photos/p-storefront.jpg";        // Park Street facade

// Focaccia close-ups
const IMG_ROSSA            = "/photos/p-hero-rossa.jpg";        // tomato + chili + olives
const IMG_PIZZA_ROSSA      = "/photos/p-pizza-rossa.jpg";       // pizza alla romana
const IMG_MARGHERITA       = "/photos/p-margherita-focaccia.jpg";
const IMG_ROSEMARY         = "/photos/p-rosemary-focaccia.jpg";
const IMG_OREGANO          = "/photos/p-oregano-focaccia.jpg";
const IMG_OLIVE            = "/photos/p-olive-focaccia.jpg";
const IMG_GARLIC           = "/photos/p-garlic-focaccia.jpg";
const IMG_THREE_CHEESE     = "/photos/p-three-cheese-focaccia.jpg";
const IMG_CARAMELIZED      = "/photos/p-caramelized-onion-focaccia.jpg";
const IMG_ESCAROLE         = "/photos/p-escarole-focaccia.jpg";
const IMG_SPINACH          = "/photos/p-spinach-focaccia.jpg";
const IMG_BROCCOLI         = "/photos/p-broccoli-focaccia.jpg";
const IMG_FOCACCIA_PANINO  = "/photos/p-focaccia-panino.jpg";   // salumi panini family

// Dolci & bread
const IMG_BOMBOLONI        = "/photos/p-bomboloni-dusted.jpg";  // powdered-sugar bomboloni
const IMG_BOMBOLONI_FILLED = "/photos/p-bomboloni-filled.jpg";  // filled-to-order bomboloni
const IMG_CROISSANT        = "/photos/p-croissant.jpg";         // hand-laminated croissant
const IMG_BREAD_LOAVES     = "/photos/p-bread-loaves.jpg";      // rustico pane
const IMG_BAGUETTES        = "/photos/p-baguettes.jpg";         // italian baguettes

// ============================================================
//  FOCACCIA  (menu items)
//  Each row is one focaccia flavor. To change a price, edit the
//  `regularPrice` number. To add a flavor, copy a whole row and
//  edit the new row. `featured: true` shows the "Popular" badge.
// ============================================================

export const focaccia: MenuItem[] = [
  { id: "romana", name: "Romana Focaccia", notes: "Extra-virgin olive oil and salt", regularPrice: 6, tag: "classico", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_OREGANO, imageAlt: "Romana focaccia, golden top with EVOO" },
  { id: "rosemary", name: "Rosemary Focaccia", notes: "Fresh rosemary, EVOO, salt", regularPrice: 7, tag: "classico", noticeDays: orderTimingRules.specialOrderBufferDays, featured: true, image: IMG_ROSEMARY, imageAlt: "Rosemary focaccia close-up with fresh rosemary leaves" },
  { id: "sage", name: "Sage Focaccia", notes: "Fresh sage, EVOO, salt", regularPrice: 7, tag: "classico", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_ROSEMARY, imageAlt: "Sage focaccia with fresh sage leaves and EVOO" },
  { id: "mixed-herbs", name: "Mixed Herbs Focaccia", notes: "Oregano, rosemary, sage, EVOO, salt", regularPrice: 7, tag: "classico", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_OREGANO, imageAlt: "Mixed herbs focaccia, oregano-flecked" },
  { id: "rossa", name: "Rossa alla Romana Focaccia", notes: "Tomato sauce, chili flakes, black pepper, EVOO, salt", regularPrice: 7, tag: "pomodoro", noticeDays: orderTimingRules.specialOrderBufferDays, featured: true, image: IMG_ROSSA, imageAlt: "Rossa alla Romana focaccia: tomato, chili, olives, and herbs" },
  { id: "pizza-romana", name: "Pizza alla Romana Focaccia", notes: "Tomato, mozzarella, black pepper, EVOO, salt", regularPrice: 7, tag: "pomodoro", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_PIZZA_ROSSA, imageAlt: "Pizza alla Romana focaccia with tomato and mozzarella" },
  { id: "margherita", name: "Margherita Focaccia", notes: "Tomato, mozzarella, basil, EVOO, black pepper, salt", regularPrice: 7, tag: "pomodoro", noticeDays: orderTimingRules.specialOrderBufferDays, featured: true, image: IMG_MARGHERITA, imageAlt: "Margherita focaccia with tomato, mozzarella, and basil" },
  { id: "three-cheese", name: "Three-Cheese Focaccia", notes: "Mozzarella, provolone, smoked gouda", regularPrice: 7, tag: "formaggio", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_THREE_CHEESE, imageAlt: "Three-cheese focaccia, melted cheese top" },
  { id: "mortadella", name: "Mortadella Focaccia", notes: "Mortadella with shredded mozzarella", regularPrice: 7, tag: "salumi", noticeDays: orderTimingRules.specialOrderBufferDays, featured: true, image: IMG_FOCACCIA_PANINO, imageAlt: "Mortadella focaccia panino, split warm" },
  { id: "soppressata", name: "Soppressata Focaccia", notes: "Soppressata with shredded mozzarella", regularPrice: 7, tag: "salumi", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_FOCACCIA_PANINO, imageAlt: "Soppressata focaccia panino, split warm" },
  { id: "roasted-garlic", name: "Roasted Garlic Focaccia", notes: "Roasted garlic and extra-virgin olive oil", regularPrice: 7, tag: "verdura", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_GARLIC, imageAlt: "Roasted garlic focaccia with whole garlic cloves" },
  { id: "green-olives", name: "Green Olives Focaccia", notes: "Spanish green olives, EVOO", regularPrice: 7, tag: "verdura", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_OLIVE, imageAlt: "Green olives focaccia with whole olives baked in" },
  { id: "oregano-chili", name: "Oregano & Chili Focaccia", notes: "Oregano with red chili flakes", regularPrice: 7, tag: "classico", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_OREGANO, imageAlt: "Oregano and chili focaccia with red flakes" },
  { id: "ham", name: "Ham Focaccia", notes: "Ham with mozzarella", regularPrice: 7, tag: "salumi", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_FOCACCIA_PANINO, imageAlt: "Ham focaccia panino" },
  { id: "roasted-red-pepper", name: "Roasted Red Pepper Focaccia", notes: "Roasted red peppers with mozzarella", regularPrice: 7, tag: "verdura", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_PIZZA_ROSSA, imageAlt: "Roasted red pepper focaccia, charred top" },
  { id: "zucchini", name: "Zucchini Focaccia", notes: "Zucchini with mozzarella", regularPrice: 7, tag: "verdura", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_SPINACH, imageAlt: "Zucchini focaccia with melted mozzarella" },
  { id: "escarole", name: "Escarole Focaccia", notes: "Escarole with savory Italian seasoning", regularPrice: 7, tag: "verdura", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_ESCAROLE, imageAlt: "Escarole focaccia with savory Italian seasoning" },
  { id: "pancetta", name: "Pancetta Focaccia", notes: "Pancetta with cheese and tomato accents", regularPrice: 7, tag: "salumi", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_FOCACCIA_PANINO, imageAlt: "Pancetta focaccia panino" },
  { id: "sausage", name: "Sweet Italian Sausage Focaccia", notes: "Sweet Italian sausage with mozzarella", regularPrice: 7, tag: "salumi", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_FOCACCIA_PANINO, imageAlt: "Sweet Italian sausage focaccia panino" },
  { id: "spinach", name: "Spinach Focaccia", notes: "Spinach, garlic, and olive oil", regularPrice: 7, tag: "verdura", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_SPINACH, imageAlt: "Spinach focaccia, garlic and olive oil" },
  { id: "broccoli", name: "Broccoli Focaccia", notes: "Broccoli with garlic and olive oil", regularPrice: 7, tag: "verdura", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_BROCCOLI, imageAlt: "Broccoli focaccia with garlic and olive oil" },
  { id: "caramelized-onion", name: "Caramelized Onion Focaccia", notes: "Slow caramelized onions with mozzarella", regularPrice: 7, tag: "verdura", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_CARAMELIZED, imageAlt: "Caramelized onion focaccia, deep amber top" },
  { id: "garlic-tomato-basil", name: "Roasted Garlic, Tomato Sauce & Fresh Basil Focaccia", notes: "Roasted garlic, tomato sauce, basil, EVOO", regularPrice: 7, tag: "pomodoro", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_PIZZA_ROSSA, imageAlt: "Roasted garlic, tomato, and basil focaccia" },
  { id: "prosciutto", name: "Prosciutto Focaccia", notes: "Prosciutto with mozzarella", regularPrice: 7, tag: "salumi", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_FOCACCIA_PANINO, imageAlt: "Prosciutto focaccia panino" },
  { id: "pancetta-pecorino", name: "Pancetta, Pecorino, Tomato Sauce Focaccia", notes: "Pancetta, pecorino, tomato sauce", regularPrice: 7, tag: "salumi", noticeDays: orderTimingRules.specialOrderBufferDays, image: IMG_PIZZA_ROSSA, imageAlt: "Pancetta, pecorino, tomato sauce focaccia" },
];

const fillingOptions: ProductOption[] = [
  { id: "fruit-preserves", label: "Fruit Preserves" },
  { id: "crema", label: "Crema Pasticcera" },
  { id: "cannoli", label: "Cannoli" },
  { id: "pistachio", label: "Pistachio Cream with Roasted Almonds" },
  { id: "nutella", label: "Nutella" },
  { id: "plain", label: "No Filling" },
];

// ============================================================
//  DOLCI  (bomboloni, muffins, croissants)
// ============================================================

export const dolci: MenuItem[] = [
  {
    id: "bomboloni",
    category: "Bomboloni",
    name: "Bomboloni",
    notes: "Classic Italian doughnuts with flavor selected by the customer",
    price: 3,
    featured: true,
    choiceLabel: "Filling",
    defaultOptionId: "crema",
    options: fillingOptions,
    image: IMG_BOMBOLONI,
    imageAlt: "Bomboloni dusted with powdered sugar, lined up fresh",
  },
  {
    id: "italian-muffins",
    category: "Italian Muffins",
    name: "Italian Muffins",
    notes: "Panettone-inspired Italian muffins, available plain or filled",
    price: 3.5,
    choiceLabel: "Flavor",
    defaultOptionId: "classic",
    options: [
      { id: "classic", label: "Classic No Filling" },
      { id: "fruit-preserves", label: "Fruit Preserves" },
      { id: "crema", label: "Crema Pasticcera" },
      { id: "cannoli", label: "Cannoli" },
      { id: "pistachio", label: "Pistachio Cream with Roasted Almonds" },
      { id: "nutella", label: "Nutella" },
      { id: "chocolate-chips", label: "Chocolate Chips" },
      { id: "white-chocolate-chips", label: "White Chocolate Chips" },
    ],
    image: IMG_BOMBOLONI_FILLED,
    imageAlt: "Panettone-style Italian muffins, filled to order with pistachio cream, crema, and nutella",
  },
  { id: "butter-croissant", category: "Croissants", name: "Butter Croissant", notes: "Hand-laminated, crisp shell, airy layers", price: 3.75, bulkQty: orderTimingRules.croissantBulkQuantity, bulkBusinessDays: orderTimingRules.croissantBulkBusinessDays, image: IMG_CROISSANT, imageAlt: "Hand-laminated Daje butter croissant" },
  { id: "fruit-croissant", category: "Croissants", name: "Fruit Preserves Croissant", notes: "Filled with seasonal fruit preserves", price: 4.45, bulkQty: orderTimingRules.croissantBulkQuantity, bulkBusinessDays: orderTimingRules.croissantBulkBusinessDays, image: IMG_CROISSANT, imageAlt: "Fruit-preserve filled croissant" },
  { id: "crema-croissant", category: "Croissants", name: "Crema Pasticcera Croissant", notes: "Filled with Italian pastry cream", price: 4.45, bulkQty: orderTimingRules.croissantBulkQuantity, bulkBusinessDays: orderTimingRules.croissantBulkBusinessDays, featured: true, image: IMG_CROISSANT, imageAlt: "Crema pasticcera croissant" },
  { id: "cannoli-croissant", category: "Croissants", name: "Cannoli Croissant", notes: "Filled with cannoli cream", price: 4.45, bulkQty: orderTimingRules.croissantBulkQuantity, bulkBusinessDays: orderTimingRules.croissantBulkBusinessDays, image: IMG_CROISSANT, imageAlt: "Cannoli cream croissant" },
  { id: "pistachio-croissant", category: "Croissants", name: "Pistachio Croissant", notes: "Pistachio cream with roasted almonds", price: 4.45, bulkQty: orderTimingRules.croissantBulkQuantity, bulkBusinessDays: orderTimingRules.croissantBulkBusinessDays, image: IMG_CROISSANT, imageAlt: "Pistachio cream croissant with roasted almonds" },
  { id: "nutella-croissant", category: "Croissants", name: "Nutella + White Chocolate Croissant", notes: "Chocolate-hazelnut cream and white chocolate chips", price: 4.95, bulkQty: orderTimingRules.croissantBulkQuantity, bulkBusinessDays: orderTimingRules.croissantBulkBusinessDays, image: IMG_CROISSANT, imageAlt: "Nutella and white chocolate croissant" },
  { id: "chocolate-chip-croissant", category: "Croissants", name: "Chocolate Chip Croissant", notes: "Folded with chocolate chips", price: 3.95, bulkQty: orderTimingRules.croissantBulkQuantity, bulkBusinessDays: orderTimingRules.croissantBulkBusinessDays, image: IMG_CROISSANT, imageAlt: "Chocolate chip croissant" },
  { id: "white-chocolate-croissant", category: "Croissants", name: "White Chocolate Chip Croissant", notes: "Folded with white chocolate chips", price: 3.95, bulkQty: orderTimingRules.croissantBulkQuantity, bulkBusinessDays: orderTimingRules.croissantBulkBusinessDays, image: IMG_CROISSANT, imageAlt: "White chocolate chip croissant" },
];

// ============================================================
//  BREAD
// ============================================================

export const breads: MenuItem[] = [
  { id: "rustico-pane", category: "Bread", name: "Rustico Pane", notes: "Rustic Italian bread", price: 6.5, image: IMG_BREAD_LOAVES, imageAlt: "Rustico pane: rustic Italian bread loaves, flour-dusted" },
  { id: "small-ciabatta-subs", category: "Bread", name: "Small Ciabatta Subs", notes: "Individual ciabatta rolls for sandwiches", price: 3.5, image: IMG_BAGUETTES, imageAlt: "Small ciabatta sub rolls, ready for sandwiches" },
  { id: "dinner-rolls", category: "Bread", name: "Dinner Rolls", notes: "Fresh dinner rolls for the table", price: 1.5, image: IMG_BREAD_LOAVES, imageAlt: "Fresh dinner rolls for the table" },
  { id: "italian-baguette", category: "Bread", name: "Italian Baguette", notes: "Crusty Italian baguette", price: 6, image: IMG_BAGUETTES, imageAlt: "Italian baguettes in the Daje bakery basket" },
];

// ============================================================
//  SPECIAL ORDERS
// ============================================================

export const specialOrders: MenuItem[] = [
  {
    id: "antipasto-board",
    category: "Special Orders",
    name: "Antipasto Board",
    notes:
      "Traditional antipasto with assorted imported Italian cold cuts, homemade roasted and marinated mixed veggies, Italian cheeses and olives. Comes with two regular focaccias of your choice: Roman, Rosemary, or Oregano with Red Chili Flakes. Serves 10-12 people.",
    price: 79.95,
    noticeDays: orderTimingRules.specialOrderBufferDays,
    featured: true,
    choiceLabel: "Included focaccia",
    defaultOptionId: "roman-rosemary",
    options: [
      { id: "roman-rosemary", label: "Roman + Rosemary" },
      { id: "roman-oregano", label: "Roman + Oregano with Red Chili Flakes" },
      { id: "rosemary-oregano", label: "Rosemary + Oregano with Red Chili Flakes" },
    ],
    image: IMG_ANTIPASTO,
    imageAlt: "Antipasto board: imported cold cuts, marinated vegetables, Italian cheeses, olives, and grapes",
  },
];

// ============================================================
//  IMAGES
//  Photos used in the hero, story, and gallery sections.
//  To replace a photo, drop the new file in /public/photos/
//  with the SAME filename.
// ============================================================

export const images = {
  hero: IMG_HERO_ROSSA,
  dolci: IMG_BOMBOLONI,
  // The only storefront/interior facade photos we have are 229x164 Instagram
  // thumbnails — fine for the carousel where they show at native size, but they
  // pixelate when displayed at strip width. Until we get hi-res shots from the
  // owners, the storefront strip and story section use hi-res craft photos.
  shop: IMG_FOCACCIA_STACK,
  storefront: IMG_BAGUETTES,
  logo: "/photos/daje-made-with-love.png",
  carousel: [
    { src: IMG_ROSSA, title: "Rossa alla Romana", caption: "Tomato, chili, EVOO" },
    { src: IMG_MARGHERITA, title: "Margherita", caption: "Tomato, mozzarella, basil" },
    { src: IMG_ROSEMARY, title: "Rosemary focaccia", caption: "Fresh rosemary, EVOO, salt" },
    { src: IMG_BOMBOLONI, title: "Bomboloni", caption: "Filled to order, dusted with sugar" },
    { src: IMG_BOMBOLONI_FILLED, title: "Italian muffins", caption: "Pistachio, crema, nutella" },
    { src: IMG_ANTIPASTO, title: "Antipasto board", caption: "Serves 10-12 · 5-day notice" },
    { src: IMG_BREAD_LOAVES, title: "Rustico pane", caption: "Rustic Italian loaves" },
    { src: IMG_BAGUETTES, title: "Italian baguettes", caption: "Crusty, baked daily" },
    { src: IMG_FOCACCIA_STACK, title: "From the kitchen", caption: "Trays of focaccia, just-baked" },
    { src: IMG_STOREFRONT, title: "Daje on Park Street", caption: `${contact.address}, ${contact.city}` },
  ],
};

export const menuVisuals: Record<MenuCategory, MenuVisual> = {
  focaccia: {
    label: "Focaccia romana",
    title: "Choose a size, then pick the flavor.",
    copy:
      "Regular for a small table, large for family pickup, or full sheet for parties, office lunches, holidays, and weekend plans.",
    image: IMG_ROSSA,
  },
  dolci: {
    label: "Dolci",
    title: "Reserve pastries before the case moves.",
    copy: "Bomboloni, Italian muffins, and hand-laminated croissants are best ordered ahead when you need a flavor or quantity.",
    image: IMG_BOMBOLONI,
  },
  breads: {
    label: "Bread",
    title: "Fresh bread for dinners, sandwiches, and boards.",
    copy: "Rustico pane, baguettes, ciabatta subs, and dinner rolls are baked in limited batches for the day.",
    image: IMG_BREAD_LOAVES,
  },
  special: {
    label: "Party and catering",
    title: "Antipasto, full sheets, holidays, and office orders.",
    copy: "Larger orders need planning so Daje can bake fresh, confirm timing, and protect the kitchen from waste.",
    image: IMG_ANTIPASTO,
  },
};

export const tagDefinitions: { id: string; label: string; meaning: string }[] = [
  { id: "classico", label: "Classico", meaning: "Traditional Roman style: olive oil, salt, simple herbs." },
  { id: "pomodoro", label: "Pomodoro", meaning: "Tomato-based, the colorful Roman \"rossa\" family." },
  { id: "salumi", label: "Salumi", meaning: "Topped or filled with cured Italian meats." },
  { id: "verdura", label: "Verdura", meaning: "Vegetable-led, often paired with mozzarella." },
  { id: "formaggio", label: "Formaggio", meaning: "Cheese-forward focaccia." },
];

// ============================================================
//  OWNERS
//  The story shown in the "Our story" section.
// ============================================================

export const owners = {
  primary: "Ricardo Passini",
  partner: "Chiara Passini",
  story:
    "Ricardo trained in Roman bakeries and worked in professional kitchens for over two decades before opening Daje on Park Street with Chiara. The bread we bake here is the bread he grew up on.",
  signoff: "— Ricardo & Chiara",
  since: 2024,
};

// ============================================================
//  CUSTOMER FAVORITES
//  Tiles shown in the "From the case" rail near the top of the
//  homepage. Rotate these whenever you want - they are not
//  meant to be a daily-fresh list.
// ============================================================

export const customerFavorites = {
  heading: "Customer favorites.",
  copy: "The bakes people come back for. Walk in early or text to reserve before sell-out.",
  items: [
    { name: "Rossa alla Romana", note: "Tomato, chili, EVOO", image: IMG_ROSSA },
    { name: "Margherita Focaccia", note: "Tomato, mozzarella, basil", image: IMG_MARGHERITA },
    { name: "Bomboloni", note: "Filled to order", image: IMG_BOMBOLONI },
    { name: "Antipasto Board", note: "Serves 10-12 · 5-day notice", image: IMG_ANTIPASTO },
    { name: "Rosemary Focaccia", note: "Fresh rosemary, EVOO, salt", image: IMG_ROSEMARY },
    { name: "Rustico Pane", note: "Rustic Italian loaves", image: IMG_BREAD_LOAVES },
  ],
};

// ============================================================
//  BUNDLES
//  Pre-built combos shown on the homepage.
//  - `badge` is optional. Allowed values: "Best seller", "New",
//    or "Limited". Leave it off if you don't want a badge.
// ============================================================

export type Bundle = {
  id: string;
  name: string;
  copy: string;
  serves: string;
  price: number;
  items: string[];
  image: string;
  badge?: "Best seller" | "New" | "Limited";
};

export const bundles: Bundle[] = [
  {
    id: "sunday-brunch-tray",
    name: "Sunday Brunch Tray",
    copy: "The easiest weekend pickup: focaccia for the table, pastries for the kids, bread for the antipasto bowl.",
    serves: "6-8",
    price: 48,
    items: [
      "1 Large Rosemary Focaccia",
      "6 Bomboloni (mixed fillings)",
      "4 Butter Croissants",
      "1 Rustico Pane",
    ],
    image: IMG_BOMBOLONI,
    badge: "Best seller",
  },
  {
    id: "office-lunch-12",
    name: "Office Lunch for 12",
    copy: "A better Friday lunch than generic takeout: a full sheet of focaccia plus ciabatta subs for the team.",
    serves: "10-12",
    price: 92,
    items: [
      "1 Full Sheet Margherita Focaccia",
      "1 Full Sheet Rosemary Focaccia",
      "6 Small Ciabatta Subs",
    ],
    image: IMG_MARGHERITA,
    badge: "New",
  },
  {
    id: "italian-appetizer-night",
    name: "Italian Appetizer Night",
    copy: "Set the table Roman-style: an antipasto board with two focaccias and a loaf of rustico to round it out.",
    serves: "8-10",
    price: 99,
    items: [
      "1 Antipasto Board (includes 2 regular focaccias)",
      "1 Rustico Pane",
    ],
    image: IMG_ANTIPASTO,
  },
];

// ============================================================
//  HOLIDAY BANNER
//
//  To SHOW the banner at the top of the site:
//    1. Set `enabled: true`
//    2. Update name, pickupDate, orderBy, and copy below
//    3. Save - the banner is live
//
//  To HIDE the banner:
//    Set `enabled: false`
//    (leave the other fields alone - they're saved for next time)
// ============================================================

export const upcomingHoliday = {
  enabled: false,
  name: "Easter Sunday",
  pickupDate: "April 20, 2026",
  orderBy: "April 14, 2026",
  copy: "Order your colomba, focaccia trays, and antipasto boards for Easter pickup.",
};

// ============================================================
//  REVIEWS  (curated — the homepage source of truth)
//
//  The homepage shows these 6 curated quotes, not a live Google
//  feed. "Newest" is not the same as "best." Hand-pick the
//  highest-converting, on-brand reviews and rotate them when
//  you have a better one.
//
//  To swap a quote: edit text/author/relativeTime in the row.
//  To add or remove: add or remove rows. Keep the list around 6.
//
//  The "Read more on Google" link sends customers to the live
//  Google profile so they can see the full review history.
// ============================================================

export type CuratedReview = {
  author: string;
  rating: number;
  text: string;
  relativeTime: string;
};

export const curatedReviews: CuratedReview[] = [
  {
    author: "Maria R.",
    rating: 5,
    text:
      "Best focaccia in MetroWest. The rossa tastes like Rome — crisp on the bottom, fluffy on the inside, and the tomato is bright, not sweet. We pre-order a full sheet every other Friday now.",
    relativeTime: "2 weeks ago",
  },
  {
    author: "Jon D.",
    rating: 5,
    text:
      "Ordered an antipasto board for a family gathering. Beautifully arranged, generous portions, and it came with two of their focaccias. Everyone asked where it was from.",
    relativeTime: "a month ago",
  },
  {
    author: "Anna P.",
    rating: 5,
    text:
      "The bomboloni are dangerous. The pistachio cream filling is the real deal — not too sweet, real pistachio. Showed up at 9am on a Saturday and they were still warm.",
    relativeTime: "3 weeks ago",
  },
  {
    author: "Tom K.",
    rating: 5,
    text:
      "Hand-laminated croissants you can taste the butter in. We do a standing weekly order for the office. Ricardo and Chiara are wonderful — feels like a real Italian bakery, not a corporate chain.",
    relativeTime: "a month ago",
  },
  {
    author: "Lucia M.",
    rating: 5,
    text:
      "Walked in last weekend and got the pancetta focaccia warm and pressed. Took it home, sliced it for lunch. Best $7 we have spent in Medfield in a long time.",
    relativeTime: "5 days ago",
  },
  {
    author: "Sara B.",
    rating: 5,
    text:
      "Booked Daje for a Christmas Eve party — two full sheets of focaccia and an antipasto board. Pickup was on time, the lead-time texting was clear, and the board looked like something out of a magazine. Already planning Easter.",
    relativeTime: "4 months ago",
  },
];

export const reviewsMeta = {
  source: "Google",
  googleProfileUrl: "https://www.google.com/search?q=Daje+Medfield+Reviews",
  aggregateRating: 4.9,
  totalReviews: 47,
};

// ============================================================
//  PARTY / REVENUE FEATURE CARDS
//  The four party-order tiles in the "Party and catering"
//  section. Edit copy here.
// ============================================================

export const revenueFeatures: RevenueFeature[] = [
  {
    id: "full-sheet",
    label: "Focaccia trays",
    title: "Full sheet focaccia for 20-22.",
    copy: "The easiest upgrade for birthdays, team lunches, holidays, and weekend family tables.",
    cta: "Order Focaccia",
    href: "#menu-start",
    image: IMG_ROSSA,
  },
  {
    id: "antipasto",
    label: "Antipasto board",
    title: "A ready-to-share Italian board.",
    copy: "Serves 10-12 with imported cold cuts, marinated vegetables, Italian cheeses, olives, and two focaccias.",
    cta: "Plan Party Order",
    href: "#party-orders",
    image: IMG_ANTIPASTO,
  },
  {
    id: "weekend-pastries",
    label: "Reserve weekend pastries.",
    title: "Bomboloni and croissants, set aside for you.",
    copy: "Best for weekend guests, brunches, school mornings, and anyone who does not want to miss the morning case.",
    cta: "Reserve Pastries",
    href: "#menu-start",
    image: IMG_BOMBOLONI,
  },
  {
    id: "office",
    label: "Office lunches",
    title: "A better lunch than generic takeout.",
    copy: "Focaccia sheets, bread, pastries, and antipasto make an easy pickup order for teams around MetroWest.",
    cta: "Text Daje",
    href: `sms:${contact.preorderSms}`,
    image: IMG_FOCACCIA_STACK,
  },
];

export const trustProof = [
  { label: "Real bakery", value: contact.address, copy: `A local storefront in ${contact.city}, not a faceless ordering app.` },
  { label: "Fresh batches", value: "Limited daily", copy: "Walk in early or text ahead when you need a specific item." },
  { label: "Party ready", value: "Serves 10-22", copy: "Antipasto boards and full sheets give customers a clear large-order path." },
  { label: "Kitchen safe", value: "Confirmed by payment", copy: "Daje reviews timing and availability before baking." },
];

export const answerBlocks = [
  {
    question: "How do I pre-order Daje focaccia?",
    answer:
      "Build a pickup request on the menu, then open a pre-filled text to Daje. The order is not final until Daje confirms availability, timing, and payment.",
  },
  {
    question: "Does Daje make party or catering orders?",
    answer:
      "Yes. Full sheet focaccia, antipasto boards, pastry quantities, holidays, office lunches, and recurring orders can be requested with advance notice.",
  },
  {
    question: "When should I visit?",
    answer:
      "Walk-ins are welcome while fresh goods last. The case is strongest early, and pre-ordering is the best way to guarantee a specific item.",
  },
];

// ============================================================
//  FAQS
//  Questions and answers shown at the bottom of the homepage.
//  Phone and address strings here are filled in automatically
//  from CONTACT - just edit the rest of the answer.
// ============================================================

export const faqs = [
  {
    question: "Can I walk in and buy fresh goods?",
    answer:
      "Yes. Walk-ins are welcome, but Daje bakes fresh in limited batches and popular items sell out. The menu can change day to day, so customers should pre-order or special order when they need to guarantee a specific item, flavor, or quantity.",
  },
  {
    question: "How do I pre-order from Daje?",
    answer: `Build a cart on this site, enter your name, phone, email, pickup date, pickup window, and schedule type, then open a pre-filled text draft to Daje at ${contact.preorderText}. Your order is not final until you send the text, Daje confirms availability, and payment is arranged.`,
  },
  {
    question: "What is the notice policy for special orders?",
    answer:
      "Special orders must be placed at least 5 days before pickup. Croissant orders of 6 or more are made to order and require 3 business days' advance notice.",
  },
  {
    question: "Where is Daje located?",
    answer: `Daje is at ${contact.address}, ${contact.city}, ${contact.state} ${contact.zip}. The bakery serves ${contact.city} and nearby towns including Dover, Sherborn, Walpole, Millis, Norfolk, Westwood, Needham, and Wellesley.`,
  },
  {
    question: "Why does the order form ask for my phone number?",
    answer:
      "We bake to order. Your phone is how Daje confirms timing and pickup. We do not send marketing texts without asking first.",
  },
  {
    question: "What do the focaccia tags mean?",
    answer:
      "Classico is traditional (olive oil, salt, herbs). Pomodoro is tomato-based — the Roman \"rossa\" family. Salumi is topped with cured Italian meats. Verdura is vegetable-led. Formaggio is cheese-forward.",
  },
];
