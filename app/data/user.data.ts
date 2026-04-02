import type { User } from "@/app/lib/types/dashboard.types";

export const USERS: User[] = [
  {
    id: 1,
    name: "Arjun Sharma",
    age: 28,
    active: true,
    purchases: [1200, 3400, 800],
  },
  { id: 2, name: "Priya Nair", age: 34, active: true, purchases: [5500, 2100] },
  { id: 3, name: "Rohan Mehta", age: 22, active: false, purchases: [300, 150] },
  {
    id: 4,
    name: "Sunita Rao",
    age: 41,
    active: true,
    purchases: [8800, 1200, 500],
  },
  { id: 5, name: "Vikram Iyer", age: 29, active: false, purchases: [900] },
  {
    id: 6,
    name: "Neha Gupta",
    age: 36,
    active: true,
    purchases: [4200, 3100, 700],
  },
  { id: 7, name: "Amit Joshi", age: 25, active: true, purchases: [2200, 1800] },
  {
    id: 8,
    name: "Kavya Pillai",
    age: 31,
    active: false,
    purchases: [600, 400],
  },
  {
    id: 9,
    name: "Faizan Raza",
    age: 24,
    active: true,
    purchases: [600, 400, 1000, 2000, 4000, 5000],
  },
];