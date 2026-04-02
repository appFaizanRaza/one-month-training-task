export interface User {
  id: number;
  name: string;
  age: number;
  active: boolean;
  purchases: number[];
}

export type SortKey = "pd" | "pa" | "aa" | "ad" | "";