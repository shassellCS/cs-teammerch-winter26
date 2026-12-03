/*
 * City Silo merch catalogue — product data.
 * To add or update an item, edit this list. No build step needed.
 *
 * cost:     employee cost price in dollars (number), or null while pricing is TBD.
 * status:   "available" | "coming-soon" | "sold-out"
 * variants: each variant can have its own image (and its own cost, if it differs).
 */
window.CATEGORIES = ["Tees", "Sweatshirts", "Hats"];

window.PRODUCTS = [
  {
    id: "made-with-goodness-tee",
    name: "Made With Goodness Tee",
    category: "Tees",
    status: "coming-soon",
    cost: 15.25,
    color: "Mustard",
    blank: "Bella+Canvas tee",
    decoration: "Screen print · left chest + back, 1 color (PMS 470C)",
    sizes: [],
    description: "\"Made With Goodness\" script on the back with the sunrise City Silo + Table + Pantry mark. Small logo on the left chest.",
    variants: [
      { label: "Memphis, Tenn", image: "assets/products/made-with-goodness-tee-memphis.jpg" },
      { label: "Little Rock, Arkansas", image: "assets/products/made-with-goodness-tee-little-rock.jpg" },
      { label: "Memphis | Little Rock", image: "assets/products/made-with-goodness-tee-mem-lr.jpg" }
    ]
  },
  {
    id: "good-roots-tee",
    name: "Good Roots Tee",
    category: "Tees",
    status: "coming-soon",
    cost: 15.25,
    color: "Heather Royal Blue",
    blank: "Bella+Canvas 3001 CVC",
    decoration: "Screen print · front + sleeve, 5 colors",
    sizes: [],
    description: "Retro stacked \"Good Roots\" graphic on the front with the City Silo script logo on the sleeve.",
    variants: [
      { label: "Heather Royal Blue", image: "assets/products/good-roots-tee.jpg" }
    ]
  },
  {
    id: "born-and-raised-tee",
    name: "Born and Raised Tee",
    category: "Tees",
    status: "available",
    cost: 15.25,
    color: "Forest Green",
    blank: "Bella+Canvas 3001",
    decoration: "Front + back print",
    sizes: [],
    description: "City Silo round logo on the front. \"Born & raised in Memphis Tennessee\" on the back.",
    variants: [
      { label: "Forest Green", image: "assets/products/born-and-raised-tee.jpg" }
    ]
  },
  {
    id: "logo-ringer-tee",
    name: "Logo Ringer Tee",
    category: "Tees",
    status: "available",
    cost: 15.25,
    color: "White with green trim",
    blank: "Tultex ringer tee",
    decoration: "Front print",
    sizes: [],
    description: "Classic ringer tee with the big City Silo round logo on the front.",
    variants: [
      { label: "White / Green", image: "assets/products/logo-ringer-tee.jpg" }
    ]
  },
  {
    id: "skyline-tee",
    name: "Skyline Tee",
    category: "Tees",
    status: "available",
    cost: 15.25,
    color: "Navy",
    blank: "Bella+Canvas tee",
    decoration: "Front print",
    sizes: [],
    description: "Sunset skyline with the City Silo silo and barn above the City Silo logo.",
    variants: [
      { label: "Navy", image: "assets/products/skyline-tee.jpg" }
    ]
  },
  {
    id: "memphis-chick-tee",
    name: "Memphis Chick Tee",
    category: "Tees",
    status: "available",
    cost: 15.25,
    color: "Athletic Heather",
    blank: "Bella+Canvas",
    decoration: "Front + back print",
    sizes: [],
    description: "\"Memphis Chick\" diamond on the front with a small City Silo round logo on the back.",
    variants: [
      { label: "Athletic Heather", image: "assets/products/memphis-chick-tee.jpg" }
    ]
  },
  {
    id: "skyline-hoodie",
    name: "Skyline Hoodie",
    category: "Sweatshirts",
    status: "available",
    cost: 22.50,
    color: "Navy",
    blank: "Lane Seven French Terry hoodie",
    decoration: "Front print",
    sizes: [],
    description: "Lightweight French terry hoodie with the sunset skyline and City Silo logo.",
    variants: [
      { label: "Navy", image: "assets/products/skyline-hoodie.jpg" }
    ]
  },
  {
    id: "city-silo-crewneck",
    name: "City Silo Crewneck",
    category: "Sweatshirts",
    status: "available",
    cost: 22.50,
    color: "Forest Green",
    blank: "Champion Powerblend crewneck",
    decoration: "Front + back print",
    sizes: [],
    description: "Classic Champion crewneck with the City Silo script across the chest.",
    variants: [
      { label: "Forest Green", image: "assets/products/city-silo-crewneck.jpg" }
    ]
  },
  {
    id: "tp-rope-hat",
    name: "City Silo T+P Rope Hat",
    category: "Hats",
    status: "coming-soon",
    cost: 17.50,
    color: "Sage with white rope",
    blank: "Richardson 256 rope cap",
    decoration: "Digital print",
    sizes: ["One size · adjustable"],
    description: "Sunrise mark over CITY SILO with script Table + Pantry.",
    variants: [
      { label: "Sage", image: "assets/products/tp-hat.jpg" }
    ]
  },
  {
    id: "monogram-cap",
    name: "Monogram Cap",
    category: "Hats",
    status: "coming-soon",
    cost: 17.50,
    color: "Forest green",
    blank: "AS Colour Class Canvas 1156",
    decoration: "Embroidery",
    sizes: ["One size · adjustable"],
    description: "Arched CITY SILO over the CS monogram, with EST. 2017 and TABLE + PANTRY.",
    variants: [
      { label: "Forest Green", image: "assets/products/monogram-cap.jpg" }
    ]
  },
  {
    id: "good-roots-trucker",
    name: "Good Roots Trucker",
    category: "Hats",
    status: "coming-soon",
    cost: 17.50,
    color: "Columbia Blue",
    blank: "OTTO 5-panel high-crown mesh trucker",
    decoration: "Digital print + embroidery",
    sizes: ["One size · snapback"],
    description: "The Good Roots graphic on a foam-front trucker, with the City Silo script embroidered on the side.",
    variants: [
      { label: "Columbia Blue", image: "assets/products/good-roots-trucker.jpg" }
    ]
  },
  {
    id: "round-logo-trucker",
    name: "Round Logo Trucker",
    category: "Hats",
    status: "available",
    cost: 17.50,
    color: "Charcoal / white mesh",
    blank: "Outdoor Cap FWT-130",
    decoration: "Front logo",
    sizes: ["One size · adjustable"],
    description: "Soft charcoal trucker with the white City Silo round logo.",
    variants: [
      { label: "Charcoal", image: "assets/products/round-logo-trucker.jpg" }
    ]
  },
  {
    id: "round-logo-foam-trucker",
    name: "Round Logo Foam Trucker",
    category: "Hats",
    status: "available",
    cost: 17.50,
    color: "Kelly green / white",
    blank: "OTTO foam-front trucker",
    decoration: "Front logo",
    sizes: ["One size · snapback"],
    description: "Throwback foam-front trucker with the City Silo round logo.",
    variants: [
      { label: "Kelly Green", image: "assets/products/round-logo-foam-trucker.jpg" }
    ]
  },
  {
    id: "good-vibes-hat",
    name: "Good Vibes Hat",
    category: "Hats",
    status: "available",
    cost: 17.50,
    color: "Heather grey / birch, dark green bill",
    blank: "Richardson 112",
    decoration: "Front patch + back print",
    sizes: ["One size · snapback"],
    description: "\"good vibes only.\" patch on the front with CITY SILO arched across the back.",
    variants: [
      { label: "Heather / Green", image: "assets/products/good-vibes-hat.jpg" }
    ]
  },
  {
    id: "foxy-bbq-hat",
    name: "Foxy BBQ Hat",
    category: "Hats",
    status: "available",
    cost: 17.50,
    color: "White / light blue, gold bill",
    blank: "Richardson 112",
    decoration: "Front patch + back print",
    sizes: ["One size · snapback"],
    description: "Red \"foxybbq\" patch on the front with CITY SILO arched across the back.",
    variants: [
      { label: "Blue / Gold", image: "assets/products/foxy-bbq-hat.jpg" }
    ]
  }
];
