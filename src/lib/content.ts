/** Built-in home page content. Rooms and services show until the admin panel has its own. */

export const slides = [
  { name: "Living room", image: "/images/hero/living-room.jpg", alt: "Sofa set with a wooden wall panel" },
  { name: "Dining", image: "/images/hero/dining.jpg", alt: "Wooden dining table with chairs" },
  { name: "Office", image: "/images/hero/office.jpg", alt: "Study desk with shelves" },
];

export const categories = [
  "Bedroom", "Kitchen", "Living room", "Doors", "TV unit", "Sofa", "Storage", "Study", "Temple", "Full home",
];

/** `size` sets how many grid cells a tile covers from tablet width up. */
export const rooms = [
  { name: "Bedroom", line: "Beds and wardrobes", image: "/images/rooms/bedroom.jpg", alt: "Bed with a sliding wardrobe", size: "md:col-span-2 md:row-span-2" },
  { name: "Kitchen", line: "Modular kitchens", image: "/images/rooms/kitchen.jpg", alt: "Cream modular kitchen", size: "" },
  { name: "Temple", line: "Home mandirs", image: "/images/rooms/temple.jpg", alt: "White carved home temple", size: "md:row-span-2" },
  { name: "Living room", line: "Complete seating", image: "/images/rooms/living-room.jpg", alt: "Grey living room", size: "" },
  { name: "TV unit", line: "Wall panels and drawers", image: "/images/rooms/tv-unit.jpg", alt: "Wooden TV wall unit", size: "md:col-span-2" },
  { name: "Doors", line: "Main and room doors", image: "/images/rooms/doors.jpg", alt: "Panelled wooden main door", size: "" },
  { name: "Sofa", line: "Made to your size", image: "/images/rooms/sofa.jpg", alt: "Brown sofa with cushions", size: "" },
  { name: "Storage", line: "Shelves and racks", image: "/images/rooms/storage.jpg", alt: "Tall wooden shelves", size: "" },
  { name: "Study", line: "Desks and bookcases", image: "/images/rooms/study.jpg", alt: "Study table with chair", size: "max-md:col-span-2 md:col-span-3" },
];

export const services = [
  { name: "Full home furniture", line: "Furniture for every room, planned and made together.", image: "/images/hero/living-room.jpg" },
  { name: "Custom furniture", line: "Built to your measurements and design.", image: "/images/workshop.jpg" },
  { name: "Modular kitchen", line: "Cabinets, shutters and storage for your kitchen.", image: "/images/rooms/kitchen.jpg" },
  { name: "Furniture remodeling", line: "New life for furniture you already own.", image: "/images/rooms/sofa.jpg" },
  { name: "Wooden flooring", line: "Warm wooden floors, laid neatly.", image: "/images/rooms/living-room.jpg" },
  { name: "General carpentry", line: "Fittings, repairs and small jobs.", image: "/images/rooms/tv-unit.jpg" },
];

export const steps = [
  { title: "Send a message", text: "Tell us the room and share a photo on WhatsApp." },
  { title: "We measure", text: "We visit and take the exact sizes of your space." },
  { title: "Design and estimate", text: "You choose the wood and finish, then approve the price." },
  { title: "Build and fit", text: "We make it and fit it at your place." },
];

const photo = (path: string, alt: string) => ({ image: `/images/${path}.jpg`, alt });

/**
 * Demo gallery, shown until real jobs are published in the admin panel.
 * These are design ideas, not work that was done, so each is marked as a sample.
 */
export const projects = [
  { title: "TV unit with wall panels", sample: true, photos: [photo("rooms/tv-unit", "Wooden TV unit with a slatted wall panel")] },
  { title: "Modular kitchen", sample: true, photos: [photo("rooms/kitchen", "Modular kitchen with cream shutters")] },
  { title: "Bedroom with wardrobe", sample: true, photos: [photo("rooms/bedroom", "Wooden bed and full-height wardrobe")] },
  {
    title: "Living and dining",
    sample: true,
    photos: [photo("hero/living-room", "Living room with a wooden coffee table and wall panels"), photo("hero/dining", "Wooden dining table with chairs")],
  },
  {
    title: "Study corner",
    sample: true,
    photos: [photo("rooms/study", "Wooden study desk and bookcase"), photo("hero/office", "Office with a wooden desk and shelves")],
  },
  { title: "Main door", sample: true, photos: [photo("rooms/doors", "Solid wooden door")] },
];

/** Shown until questions are published in the admin panel, which then replaces this list. */
export const faqs = [
  { question: "Where do you work?", answer: "We are based in Upleta, Gujarat, and work on site at your home or workplace." },
  { question: "Do you have a shop or showroom?", answer: "No. All our work is done on site." },
  { question: "How do I get a price?", answer: "Send us a message about the room. We measure your space and share a design and estimate for you to approve." },
];

export type Review = { name: string; town?: string; rating: number; text: string };

