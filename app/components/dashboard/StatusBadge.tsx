import { StatusBadgeProps } from "@/app/lib/types/statusbadge";

export function StatusBadge({ active }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium
        ${active
          ? "bg-teal-50 text-teal-700"
          : "bg-red-50 text-red-700"
        }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0
          ${active ? "bg-teal-500" : "bg-red-400"}`}
      />
      {active ? "Active" : "Inactive"}
    </span>
  );
}