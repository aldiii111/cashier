import type { Dish } from "@/src/types";

// "Show all" adalah sentinel UI, bukan kategori produk.
export const CATEGORIES = [
  "Nourish Bowls",
  "Yogurt Bowls",
  "Handhelds & Wraps",
  "Small Bites & Sides",
  "Desserts",
  "Signature Coffee",
  "Bundles",
];

// ponytail: dummy sampai API siap; ganti dengan query di product/queries.ts.
export const DUMMY_DISHES: Dish[] = [
  {
    id: "dish-1",
    name: "Grilled Salmon Grain Bowl",
    price: 9.2,
    category: "Nourish Bowls",
    stock: "Sold Out",
    image: "/1.webp",
  },
  {
    id: "dish-2",
    name: "Midnight Berry Acai Bowl",
    price: 7.3,
    category: "Yogurt Bowls",
    stock: "Available",
    image: "/2.webp",
  },
  {
    id: "dish-3",
    name: "Zesty Salmon Salad Bowl",
    price: 11.7,
    category: "Nourish Bowls",
    stock: "Available",
    image: "/1.webp",
  },
  {
    id: "dish-4",
    name: "Sunshine Pitaya Bowl",
    price: 10.5,
    category: "Yogurt Bowls",
    stock: "Available",
    image: "/3.webp",
  },
  {
    id: "dish-5",
    name: "Zen Buddha Bowl",
    price: 11.6,
    category: "Nourish Bowls",
    stock: "Available",
    image: "/2.webp",
  },
  {
    id: "dish-6",
    name: "Garden Chicken Wrap",
    price: 7.2,
    category: "Handhelds & Wraps",
    stock: "Sold Out",
    image: "/3.webp",
  },
  {
    id: "dish-7",
    name: "Berry Starburst Bowl",
    price: 8.3,
    category: "Yogurt Bowls",
    stock: "Sold Out",
    image: "/2.webp",
  },
];
