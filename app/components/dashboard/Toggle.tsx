import { ToggleProps } from "@/app/lib/types/toggle";
export function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2 cursor-pointer select-none group"
    >
      <div
        className={`w-10 h-[22px] rounded-full flex items-center px-0.5 transition-colors duration-200
          ${checked ? "bg-teal-500" : "bg-gray-300 dark:bg-gray-600"}`}
      >
        <div
          className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200
            ${checked ? "translate-x-[18px]" : "translate-x-0"}`}
        />
      </div>
      <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">
        {label}
      </span>
    </button>
  );
}