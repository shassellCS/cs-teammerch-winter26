/*
 * City Silo merch catalogue — product data.
 * To add or update an item, edit this list. No build step needed.
 *
 * cost:     employee cost price in dollars (number), or null while pricing is TBD.
 * status:   "available" | "coming-soon" | "sold-out"
 * variants: each variant can have its own image (and its own cost, if it differs).
 */
window.CATEGORIES = ["Tees", "Hats"];

window.PRODUCTS = [
  {
    id: "made-with-goodness-tee",
    name: "Made With Goodness Tee",
    category: "Tees",
    status: "coming-soon",
    cost: null,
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
    cost: null,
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
    id: "tp-rope-hat",
    name: "City Silo T+P Rope Hat",
    category: "Hats",
    status: "coming-soon",
    cost: null,
    color: "Sage with white rope",
    blank: "Richardson 256 rope cap",
    decoration: "Digital print",
    sizes: ["One size · adjustable"],
    description: "Sunrise mark over CITY SILO and script Table + Pantry, with your home city underneath.",
    variants: [
      { label: "Memphis, Tenn", image: "assets/products/tp-hat-memphis.jpg" },
      { label: "Little Rock, Arkansas", image: "assets/products/tp-hat-little-rock.jpg" },
      { label: "Memphis | Little Rock", image: "assets/products/tp-hat-mem-lr.jpg" }
    ]
  },
  {
    id: "monogram-cap",
    name: "Monogram Cap",
    category: "Hats",
    status: "coming-soon",
    cost: null,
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
    cost: null,
    color: "Columbia Blue",
    blank: "OTTO 5-panel high-crown mesh trucker",
    decoration: "Digital print + embroidery",
    sizes: ["One size · snapback"],
    description: "The Good Roots graphic on a foam-front trucker, with the City Silo script embroidered on the side.",
    variants: [
      { label: "Columbia Blue", image: "assets/products/good-roots-trucker.jpg" }
    ]
  }
];
