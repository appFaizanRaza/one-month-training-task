import { User, SortKey } from "./dashboard.types";
export interface UserTableProps {
  users: User[];
  sortKey: SortKey;
  onSortChange: (key: SortKey) => void;
}