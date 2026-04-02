import { StatCardProps } from "@/app/lib/types/statcard";


export function StatCard({ label, value, sub, accent = false }: StatCardProps) {
  return (
    <div
      className={`bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 flex flex-col gap-1.5
        ${accent ? "border-l-2 border-l-teal-500" : ""}`}
    >
      <p className="text-[11px] uppercase tracking-wide text-gray-500 dark:text-gray-400">
        {label}
      </p>
      <p className={`text-2xl font-medium leading-tight ${accent ? "text-teal-700 dark:text-teal-400" : "text-gray-900 dark:text-gray-100"}`}>
        {value}
      </p>
      {sub && (
        <p className="text-[11px] text-gray-400 dark:text-gray-500">{sub}</p>
      )}
    </div>
  );
}