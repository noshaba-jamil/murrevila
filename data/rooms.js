 // ============================================================================
// DUMMY / PLACEHOLDER DATA — swap in the client's real details here.
// Nothing in /app or /components should need to change when this file is
// updated. Room photos are still placeholder illustrations (client hasn't
// shot real room photography yet) — everything under `realMedia` below IS
// real footage/photos of the actual property, supplied by the client.
// ============================================================================

export const villa = {
  name: "PlayArena Villa",
  location: "Murree",
  tagline: "Escape to the Hills",
  subline: "A private villa in Murree for family getaways, BBQ nights, and repeat guests.",
  specLine: "4 Rooms · BBQ Included · Table Tennis · Foosball · Scenic Views",
  instagramHandle: "@themurreevilla",
};

// Real, unedited footage/photos supplied by the client — used across the
// hero, gallery, and sports & recreation sections. Low-resolution because
// it's WhatsApp-compressed phone footage; swap for proper photography when
// available, same paths.
export const realMedia = {
  hero: {
    video: "/media/courtyard/hero-walkthrough.mp4",
    poster: "/media/courtyard/hero-walkthrough-poster.jpg",
  },
  courtyard: [
    { type: "image", src: "/images/real/courtyard-1.jpg", caption: "The covered courtyard — table tennis, foosball, and seating" },
    { type: "image", src: "/images/real/courtyard-2.jpg", caption: "Evening seating around the courtyard" },
        { type: "video", src: "/images/real/brbq.mp4", caption: "Courtyard seating & games corner" }, { type: "video", src: "/images/real/tennis.mp4", caption: "Courtyard seating & games corner" }, 
      { type: "video", src: "/images/real/peddle.mp4", caption: "Courtyard seating & games corner" },
  ],
  lawn: [
 { type: "image", src: "/images/real/parking-1.jpg", caption: "On-site parking, gated at night" },
    { type: "video", src: "/media/lawn/walkthrough.mp4", poster: "/media/lawn/walkthrough-poster.jpg", caption: "A walk around the lawn" },
    
  ],
  parking: [
        { type: "image", src: "/images/real/lawn-1.jpg", caption: "Open lawn, freshly laid" },
   { type: "image", src: "/images/real/lawn-1.jpg", caption: "Open lawn, freshly laid" },{ type: "video", src: "/media/courtyard/walkthrough-1.mp4", poster: "/media/courtyard/walkthrough-1-poster.jpg", caption: "A walk through the courtyard" },
    { type: "video", src: "/media/courtyard/walkthrough-2.mp4", poster: "/media/courtyard/walkthrough-2-poster.jpg", caption: "Courtyard seating & games corner" },
    { type: "video", src: "/media/parking/pan-1.mp4", poster: "/media/parking/pan-1-poster.jpg", caption: "The driveway and gate" },
    { type: "video", src: "/media/parking/pan-2.mp4", poster: "/media/parking/pan-2-poster.jpg", caption: "Parking area at night" },
  ],
};

// availability.unavailableUntil is an ISO date string or null.
export const rooms = [
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    type: "room",
    guests: { adults: 2, children: 1 },
    price: 8000,
    availability: { status: "available", unavailableUntil: null },
    description:
      "Warm, wood-panelled room with a private balcony facing the pine ridge. Mornings here mean fog burning off the valley while the kettle's still warm.",
    amenities: ["Attached bath", "Room heater", "Private balcony", "Free WiFi"],
    video: "/images/rooms/room1.mp4",
    bookedRanges: [{ from: "2026-07-20", to: "2026-07-22" }],
  },
  {
    id: "family-room",
    name: "Family Room",
    type: "room",
    guests: { adults: 3, children: 2 },
    price: 12000,
    availability: { status: "unavailable", unavailableUntil: "2026-07-28" },
    description:
      "Spacious twin-bed layout suited for families, opens onto the covered veranda. Room enough for a proper pile of suitcases and kids' shoes by the door.",
    amenities: ["Attached bath", "Room heater", "Extra bedding", "Free WiFi"],
    video: "/images/rooms/room2.mp4",
    bookedRanges: [{ from: "2026-07-14", to: "2026-07-28" }],
  },
  {
    id: "mountain-view-room",
    name: "Mountain View Room",
    type: "room",
    guests: { adults: 2, children: 0 },
    price: 9000,
    availability: { status: "available", unavailableUntil: null },
    description:
      "Elevated corner room with the best uninterrupted valley view in the villa. Best chair in the house is the one by this window.",
    amenities: ["Attached bath", "Room heater", "Free WiFi"],
    video: "/images/rooms/room3.mp4",
    bookedRanges: [{ from: "2026-08-01", to: "2026-08-03" }],
  },
   
  {
    id: "single-lawn",
    name: "Single Lawn",
    type: "lawn",
    guests: { adults: 30, children: 0 },
    price: 15000,
    availability: { status: "available", unavailableUntil: null },
    description:
      "Open lawn with a BBQ pit, table-tennis, and foosball, ideal for day gatherings, birthdays, and small family trips.",
    amenities: ["BBQ setup", "Table tennis", "Foosball", "Open seating"],
    photos: ["/images/real/lawn-1.jpg"],
    bookedRanges: [{ from: "2026-07-25", to: "2026-07-25" }],
  },
  {
    id: "double-lawn",
    name: "Double Lawn",
    type: "lawn",
    guests: { adults: 60, children: 0 },
    price: 25000,
    availability: { status: "unavailable", unavailableUntil: "2026-08-05" },
    description:
      "Full double lawn for larger events, reunions, and school trips. Enough ground for two BBQ pits going at once.",
    amenities: ["BBQ setup", "Table tennis", "Games area", "Extra parking"],
      photos: ["/images/real/lwan2.jpeg"],
    bookedRanges: [{ from: "2026-07-10", to: "2026-08-05" }],
  },
];

export const wholeVilla = {
  id: "whole-villa",
  name: "The Whole Villa",
  type: "buyout",
  guests: { adults: 80, children: 0 },
  price: 65000,
  availability: { status: "available", unavailableUntil: null },
  description:
    "All four rooms, both lawns, the courtyard, BBQ pits, table tennis, and foosball — the entire property, just for your group. This is how most of our repeat families book.",
  amenities: [
    "All 4 rooms",
    "Single & Double Lawn",
    "Covered courtyard",
    "BBQ setup",
    "Table tennis & foosball",
    "Full parking",
    "Generator backup",
  ],
  photos: ["/images/real/courtyard-1.jpg"],
  bookedRanges: [{ from: "2026-08-14", to: "2026-08-16" }],
};

export const pricing = [
  { label: "Weekday", price: 8000, unit: "per room / night", note: "Sun – Thu" },
  { label: "Weekend", price: 10500, unit: "per room / night", note: "Fri – Sat" },
  { label: "Entire villa", price: 65000, unit: "per night", note: "2-night minimum", featured: true },
];

export const quickHighlights = [
  { label: "Private Villa", icon: "home" },
  { label: "BBQ Included", icon: "bbq" },
  { label: "Table Tennis", icon: "paddle" },
  { label: "Foosball", icon: "foosball" },
  { label: "Double Lawn", icon: "lawn" },
  { label: "Games Area", icon: "dice" },
  { label: "Mountain Views", icon: "mountain" },
  { label: "Parking", icon: "car" },
];

export const sportsRecreation = [
  {
    name: "Table Tennis",
    blurb: "Set up in the covered courtyard, out of the sun and the rain.",
    icon: "paddle",
    media:  
       { type: "video", src: "/images/real/tennis.mp4", caption: "Courtyard seating & games corner" }, 
    
  },
  {
    name: "peddle",
    blurb: "Right next to the table tennis — good for a running tournament all weekend.",
    icon: "foosball",
    media:   { type: "video", src: "/images/real/peddle.mp4", caption: "Courtyard seating & games corner" },
  
  },
  {
    name: "BBQ Pit",
    blurb: "Bring your own skewers or ask us to arrange coal and grills ahead of time.",
    icon: "bbq",
      media:{  type: "video", src: "/images/real/brbq.mp4", caption: "Courtyard seating & games corner"} },
   
  {
    name: "Open Lawn",
    blurb: "Room to actually run around — cricket tape-ball, badminton, or just a blanket and a speaker.",
    icon: "lawn",
    media: realMedia.lawn[0],
  },
];

export const amenitiesIndoor = [
  { label: "Free WiFi", icon: "wifi" },
  { label: "Room heaters", icon: "bolt" },
  { label: "Attached baths", icon: "bath" },
  { label: "TV lounge", icon: "tv" },
];

export const amenitiesOutdoor = [
  { label: "BBQ setup", icon: "bbq" },
  { label: "Covered lawn seating", icon: "lawn" },
  { label: "Table tennis", icon: "paddle" },
  { label: "Foosball", icon: "foosball" },
  { label: "On-site parking", icon: "car" },
  { label: "Generator backup", icon: "bolt" },
];

// Placeholder testimonials for the demo — clearly not real guest reviews yet.
// Swap for actual guest feedback (with permission) before launch.
export const testimonials = [
  {
    name: "Ayesha R.",
    from: "Lahore",
    quote:
      "We booked the whole villa for a cousins' reunion — the lawn and the BBQ setup made the whole trip. Kids didn't want to leave.",
    rating: 5,
  },
  {
    name: "Bilal K.",
    from: "Islamabad",
    quote:
      "Table tennis and foosball right there in the courtyard meant we didn't even need to plan anything for the evenings.",
    rating: 5,
  },
  {
    name: "Sana M.",
    from: "Rawalpindi",
    quote:
      "Quiet, private, and an easy drive up. The Mountain View Room was worth asking for specifically.",
    rating: 4,
  },
];

export const faqs = [
  {
    q: "Is BBQ included?",
    a: "A BBQ pit and grill setup is available on-site for every booking. Coal and skewers can be arranged ahead of time on request — ask us when you inquire. (Client to confirm exact inclusions.)",
  },
  {
    q: "Is the villa private?",
    a: "Yes — PlayArena Villa is a private property. When you book a room, the courtyard, lawns, and games area are shared with any other guests staying that night; booking the whole villa makes the entire property exclusively yours.",
  },
  {
    q: "Can guests use the games area?",
    a: "Yes, table tennis and foosball in the courtyard are available to all guests staying at the villa, regardless of which room or lawn is booked.",
  },
  {
    q: "Is parking available?",
    a: "Yes, on-site gated parking is available for guests.",
  },
  {
    q: "Is the lawn shared?",
    a: "The lawn is shared across room bookings unless you book a lawn or the whole villa specifically for exclusive use. (Client to confirm exact policy.)",
  },
  {
    q: "Are pets allowed?",
    a: "To be confirmed with the client before launch — flagging this as an open question rather than guessing.",
  },
];

export const nearbyAttractions = ["Mall Road", "Kashmir Point", "Patriata (New Murree)", "Pindi Point"];

export const contact = {
  whatsapp: "+92-300-0000000", // placeholder
  phone: "+92-300-0000000", // placeholder
  instagram: "https://instagram.com/themurreevilla",
  mapQuery: "Murree, Pakistan",
};