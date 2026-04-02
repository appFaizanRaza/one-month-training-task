import { AvatarProps } from "@/app/lib/types/avatar";

export function AvatarInitials({ name }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-[10px] font-medium shrink-0">
      {initials}
    </div>
  );
}