import { SortKey } from "@/app/lib/types/dashboard.types";
import { SortSelectProps } from "@/app/lib/types/sortselect";


const OPTIONS: { value: SortKey; label: string }[] = [
  { value: "",   label: "Sort by" },
  { value: "pd", label: "Purchase: high first" },
  { value: "pa", label: "Purchase: low first" },
  { value: "aa", label: "Age: youngest first" },
  { value: "ad", label: "Age: oldest first" },
];

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as SortKey)}
      className="h-9 px-3 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-400"
    >
      {OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}