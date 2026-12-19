/**
 * The range. To add a SKU, add its name to the `skus` list of the right category.
 * To add a category, copy one whole { ... } block and change it.
 * `homeChips` are the 3–5 SKUs shown on the home page card.
 *
 * Count note: the brief lists 24 fruits and 12 vegetables (Red and Yellow
 * Bell Pepper counted as two SKUs) = 36 SKUs.
 */

export type Category = {
  id: string; // used in links, e.g. /supply#apples
  name: string;
  skus: string[];
  homeChips: string[];
  kind: "fruit" | "vegetable";
  // TODO: client photo. Add e.g. "/images/category-apples.jpg" when ready.
  image?: string;
  imageAlt?: string;
  imageLabel: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "apples",
    name: "Apples & pome",
    kind: "fruit",
    skus: [
      "Shimla Apple",
      "Kashmiri Apple",
      "Washington Apple",
      "Kinnaur Apple",
      "Daily Apple",
      "Pear (Nakh)",
    ],
    homeChips: ["Shimla Apple", "Kashmiri Apple", "Kinnaur Apple", "Pear (Nakh)"],
    imageLabel: "Apples photo",
  },
  {
    id: "guava",
    name: "Guava & tropical",
    kind: "fruit",
    skus: [
      "Indian Guava",
      "Thai Guava",
      "Thai Pink Guava",
      "Red Diamond Guava",
      "Sapota",
      "Custard Apple",
      "Mango (Neelam)",
    ],
    homeChips: ["Thai Guava", "Red Diamond Guava", "Sapota", "Custard Apple"],
    imageLabel: "Guava photo",
  },
  {
    id: "citrus",
    name: "Citrus",
    kind: "fruit",
    skus: ["Nagpur Orange", "Mausami (Sweet Lime)", "Lemon"],
    homeChips: ["Nagpur Orange", "Mausami (Sweet Lime)", "Lemon"],
    imageLabel: "Citrus photo",
  },
  {
    id: "exotics",
    name: "Exotics",
    kind: "fruit",
    skus: [
      "Dragon Fruit",
      "Red Flesh Dragon Fruit",
      "Kiwi",
      "Shine Muscat Grapes",
      "Persimmon",
      "Sweet Tamarind",
    ],
    homeChips: ["Dragon Fruit", "Kiwi", "Shine Muscat Grapes", "Persimmon"],
    imageLabel: "Exotics photo",
  },
  {
    id: "vegetables",
    name: "Vegetables",
    kind: "vegetable",
    skus: [
      "Dhaniya",
      "Lehsun",
      "Mirch",
      "Ginger",
      "Red Bell Pepper",
      "Yellow Bell Pepper",
      "Arbi",
      "English Cucumber",
      "Cabbage",
      "Cauliflower",
      "Parwal",
      "Kundru",
    ],
    homeChips: ["Ginger", "Red Bell Pepper", "English Cucumber", "Cauliflower", "Parwal"],
    imageLabel: "Vegetables photo",
  },
  {
    id: "seasonal",
    name: "Seasonal",
    kind: "fruit",
    skus: ["Pomegranate", "Apple Ber"],
    homeChips: ["Pomegranate", "Apple Ber"],
    imageLabel: "Seasonal fruit photo",
  },
];

export const PACK_FORMATS = ["250 g punnet", "500 g net", "1 kg net", "5 kg box", "crate"];
