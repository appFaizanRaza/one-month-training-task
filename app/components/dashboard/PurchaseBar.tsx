import { PurchaseBarProps } from "@/app/lib/types/purchasebar";

export function PurchaseBar({ value, max }: PurchaseBarProps) {

  const formatted = value.toLocaleString("en-IN");

  return (
    <div className="flex items-center gap-2">
      <div className="">
           <span className="text-sm font-medium text-gray-900 dark:text-gray-100 min-w-[72px] text-right">
        ₹{formatted}
      </span>
      </div>
  
    </div>
  );
}