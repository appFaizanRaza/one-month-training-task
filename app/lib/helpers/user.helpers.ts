import type { User } from "../types/dashboard.types";

export const getTotal = (u: User) => u.purchases.reduce((a, b) => a + b, 0);