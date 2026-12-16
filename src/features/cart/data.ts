import type { CartItem } from "./types";

// ponytail: dummy sampai tabel meja DB + seed ada; ganti dengan query saat backend siap.
export const DUMMY_TABLES: string[] = [
  "Table 01",
  "Table 02",
  "Table 03",
  "Table 04",
  "Table 05",
  "Table 06",
];

// ponytail: dummy sampai state cart ada; ganti dengan state/hook di tugas wiring.
export const DUMMY_CART_ITEMS: CartItem[] = [
  {
    dish: {
      id: "dish-1",
      name: "Zesty Salmon Bowl",
      price: 14.5,
      category: "Main Dish",
      stock: "Available",
      image: "/1.webp",
    },
    quantity: 1,
    notes: "No Tomato · Extra Mayo",
  },
  {
    dish: {
      id: "dish-2",
      name: "Zesty Salmon Bowl",
      price: 14.5,
      category: "Main Dish",
      stock: "Available",
      image: "/1.webp",
    },
    quantity: 1,
    notes: "No Tomato · Extra Mayo",
  },
  {
    dish: {
      id: "dish-3",
      name: "Zesty Salmon Bowl",
      price: 14.5,
      category: "Main Dish",
      stock: "Available",
      image: "/1.webp",
    },
    quantity: 1,
    notes: "No Tomato · Extra Mayo",
  },
  {
    dish: {
      id: "dish-4",
      name: "Zesty Salmon Bowl",
      price: 14.5,
      category: "Main Dish",
      stock: "Available",
      image: "/1.webp",
    },
    quantity: 1,
    notes: "No Tomato · Extra Mayo",
  },
  {
    dish: {
      id: "dish-5",
      name: "Zesty Salmon Bowl",
      price: 14.5,
      category: "Main Dish",
      stock: "Available",
      image: "/1.webp",
    },
    quantity: 1,
    notes: "No Tomato · Extra Mayo",
  },
];
