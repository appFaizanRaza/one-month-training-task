import { SortKey } from "./dashboard.types";
export interface SortSelectProps {
  value: SortKey;
  onChange: (value: SortKey) => void;
}