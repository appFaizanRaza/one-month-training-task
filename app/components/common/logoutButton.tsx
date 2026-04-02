"use client";
import { LABELS } from "@/app/constants/labels";
import { useRouter } from "next/navigation";
export default function LogoutButton() {
      const router = useRouter();
    
      const handleLogout = () => {
        document.cookie = "token=; path=/; max-age=0";
        router.push("/login");
      };
    return (
       <div className="w-full flex p-2 bg-zinc-100 dark:bg-zinc-900 justify-end">
        <button
          onClick={handleLogout}
          className="p-2 bg-red-800 hover:bg-red-600 text-white font-medium transition cursor-pointer"
        >
         {LABELS.LOGOUT.BUTTON}
        </button>
      </div>
    );
}