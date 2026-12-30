// Prices, checklist and extras shown on /packages.
// All prices are in NZD and exclude GST.
export const priceExGst = (price) => `$${price}`;

// `service` and `frequency` must match the options in the /get-a-quote form.
const quoteUrl = (service, frequency) =>
  `/get-a-quote?${new URLSearchParams({ service, frequency })}#quote-form`;

export const regularHomeSpec = "3 bedrooms, 2 bathrooms, 1 living area, 1 kitchen, 1 laundry";

// Short summaries of the full checklists below, shown on every package card.
export const regularHighlights = [
  "Kitchen benches, stovetop and sink",
  "Showers, baths and toilets disinfected",
  "Shower glass and mirrors cleaned",
  "Surfaces and furniture dusted",
  "Skirting boards and window sills wiped",
  "Carpets vacuumed, hard floors mopped",
  "Laundry wiped down, bins emptied",
];

export const deepHighlights = [
  "Kitchen, including rangehood and filters",
  "Bathrooms, including drains and extractor fans",
  "Skirting boards in every room",
  "Light fittings and ceiling fans",
  "Under and behind beds and light furniture",
  "Couches vacuumed, under cushions too",
  "Cobwebs and bee droppings removed",
  "Carpets vacuumed, hard floors mopped",
];

export const regularPackages = [
  {
    title: "Weekly",
    price: 110,
    body: "Ideal for busy families who want a home that stays spotless.",
    url: quoteUrl("Regular Cleaning", "Weekly"),
  },
  {
    title: "Fortnightly",
    price: 130,
    badge: "Most popular",
    body: "A good balance of value and a home that always feels fresh.",
    url: quoteUrl("Regular Cleaning", "Fortnightly"),
  },
  {
    title: "Monthly",
    price: 180,
    body: "A regular reset to keep your home cared for.",
    url: quoteUrl("Regular Cleaning", "Monthly"),
  },
  {
    title: "Flexible",
    price: 220,
    body: "Book a clean whenever you need one, subject to team availability.",
    url: quoteUrl("Regular Cleaning", "Flexible"),
  },
];

export const regularChecklist = [
  {
    area: "Kitchen",
    items: [
      "Wipe countertops and backsplash",
      "Clean stovetop",
      "Wipe exterior of fridge, oven, microwave and dishwasher",
      "Clean inside of microwave",
      "Wipe down inside of oven (light clean only)",
      "Clean sink and taps",
      "Wipe cupboard doors and handles",
      "Empty and wipe inside rubbish bin",
      "Sweep and mop floor",
    ],
  },
  {
    area: "Bathrooms",
    items: [
      "Scrub and disinfect shower, tub and tiles",
      "Clean shower glass and remove soap scum",
      "Disinfect toilet (inside, outside and behind)",
      "Clean mirrors, vanity and basin",
      "Clean drawer fronts",
      "Wipe and disinfect taps and fixtures",
      "Mop floors and clean skirting boards",
      "Empty bin and replace liner",
    ],
  },
  {
    area: "Living & dining areas",
    items: [
      "Dust TV units",
      "Dust coffee tables",
      "Dust furniture",
      "Clean window sills",
      "Clean light switches and outlet covers",
      "Wipe all skirting boards",
      "Clean TV screens and remotes (light wipe only)",
    ],
  },
  {
    area: "Bedrooms",
    items: [
      "Dust and wipe bedside tables",
      "Vacuum under beds and furniture (where accessible)",
      "Clean mirrors",
      "Wipe wardrobe drawer exteriors",
      "Dust skirting boards",
      "Clean window sills",
    ],
  },
  {
    area: "Whole house",
    items: [
      "Dust and wipe all surfaces and furniture",
      "Thoroughly clean skirting boards in every room",
      "Clean window sills",
      "Vacuum carpets and rugs",
      "Clean and disinfect light switches and door handles",
      "Remove cobwebs from ceilings, corners and edges",
      "Mop all hard floors (wood, tile, vinyl)",
      "Empty all bins and replace liners",
    ],
  },
  {
    area: "Laundry",
    items: [
      "Wipe washing machine and dryer exteriors",
      "Clean laundry sink and tapware",
      "Sweep and mop floor",
      "Wipe cabinets",
    ],
  },
];

export const deepHomeSpec =
  "3 bedrooms, 2 bathrooms, 1 living area, 1 kitchen, 1 laundry";

const deepQuoteUrl = (name) =>
  `/services/deep-house-cleaning/get-a-quote?${new URLSearchParams({
    package: name,
  })}#quote-form`;

// Not part of any package. `from` marks a starting price, confirmed at the free home visit.
export const deepAddOns = [
  { title: "Shower glass treatment", price: 280, from: true },
  { title: "Deep oven cleaning", price: 150, from: true },
  { title: "Carpet shampoo", price: 150, from: true },
];

// Each package builds on the one before it: `adds` lists what's new.
export const deepPackages = [
  {
    title: "Essential",
    price: 340,
    body: "Top-to-bottom cleaning and dusting of your whole home.",
    url: deepQuoteUrl("Essential"),
  },
  {
    title: "Plus",
    price: 450,
    badge: "Popular choice",
    body: "Adds your doors and the insides of your kitchen storage.",
    buildsOn: "Essential",
    adds: [
      "Kitchen pantry cleaning",
      "Kitchen drawer cleaning",
      "Kitchen cupboard cleaning (inside)",
      "Door and door frame cleaning",
    ],
    addOns: deepAddOns,
    url: deepQuoteUrl("Plus"),
  },
  {
    title: "Premium",
    price: 590,
    body: "Adds your walls, ceilings and venetian blinds.",
    buildsOn: "Plus",
    adds: ["Wall spot cleaning", "Ceiling spot cleaning", "Venetian blinds cleaning"],
    addOns: deepAddOns,
    url: deepQuoteUrl("Premium"),
  },
  {
    title: "Complete",
    price: 790,
    body: "The full works, right through to the windows.",
    tone: "dark",
    buildsOn: "Premium",
    adds: [
      "Inside window cleaning",
      "Outside window cleaning",
      "Window joinery cleaning (frames and tracks)",
    ],
    addOns: deepAddOns,
    url: deepQuoteUrl("Complete"),
  },
];

export const deepChecklist = [
  {
    area: "Whole house",
    items: [
      "Dust and wipe all surfaces, shelves and furniture",
      "Thoroughly clean skirting boards in every room",
      "Clean and disinfect light switches and door handles",
      "Remove cobwebs from ceilings, corners and edges",
      "Remove bee droppings from ceilings",
      "Front entrance: threshold and doormat",
      "Clean window sills",
      "Vacuum carpets and rugs",
      "Mop all hard floors (wood, tile, vinyl)",
      "Empty all bins and replace liners",
    ],
  },
  {
    area: "Kitchen",
    items: [
      "Wipe countertops and backsplash",
      "Clean stovetop and rangehood",
      "Soak and degrease the rangehood filters",
      "Wipe exterior of fridge, oven, microwave and dishwasher",
      "Clean inside of microwave",
      "Wipe down inside of oven (light clean only)",
      "Clean tops of cupboards and top of fridge",
      "Clean sink and taps",
      "Wipe cupboard doors and handles",
      "Empty and wipe inside rubbish bin",
      "Sweep and mop floor",
    ],
  },
  {
    area: "Living & dining areas",
    items: [
      "Dust TV units",
      "Dust coffee tables",
      "Dust furniture",
      "Clean window sills",
      "Clean lampshades, light fittings and ceiling fans",
      "Clean under and behind light furniture",
      "Clean light switches and outlet covers",
      "Wipe all skirting boards",
      "Clean TV screens and remotes (light wipe only)",
      "Vacuum couches, including under the cushions",
      "Lift shelf items and ornaments, wipe underneath and put them back",
    ],
  },
  {
    area: "Bathrooms",
    items: [
      "Scrub and disinfect shower, tub and tiles",
      "Clean shower glass and remove soap scum",
      "Disinfect toilet (inside, outside and behind)",
      "Clean vanity doors and drawer fronts",
      "Wipe and disinfect taps and fixtures",
      "Mop floors and clean skirting boards",
      "Clean mirrors, vanity and basin",
      "Clean extractor fan cover",
      "Empty bin and replace liner",
      "Clean drains",
    ],
  },
  {
    area: "Bedrooms",
    items: [
      "Dust and wipe all furniture, including headboards and nightstands",
      "Vacuum fully under and behind beds, moving lighter beds where possible",
      "Wipe wardrobe doors and drawer exteriors",
      "Dust skirting boards",
      "Clean window sills",
      "Clean mirrors and glass surfaces",
    ],
  },
  {
    area: "Laundry",
    items: [
      "Wipe washing machine and dryer exteriors",
      "Clean laundry sink and tapware",
      "Sweep and mop floor",
      "Wipe cabinets",
    ],
  },
];

export const addOns = [
  { title: "Inside window cleaning", price: 110 },
  { title: "Outside window cleaning", price: 110 },
  { title: "Window joinery cleaning (frames & tracks)", price: 90 },
  { title: "Oven tray cleaning", price: 30, unit: "per tray" },
  { title: "Venetian blinds cleaning", price: 40 },
  { title: "Pantry & drawers cleaning", price: 90 },
  ...deepAddOns,
];
