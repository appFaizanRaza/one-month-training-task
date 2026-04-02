"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = "token=; path=/; max-age=0";
    router.push("/login");
  };

  return (
    <>
      {/* Top Bar */}
      <div className="w-full flex p-10 bg-zinc-100 dark:bg-zinc-900">
        <button
          onClick={handleLogout}
          className="px-4 py-4 bg-red-800 hover:bg-red-600 text-white font-medium transition cursor-pointer"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
          Next.js Training
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          A hands-on course to master Next.js 14
        </p>
      </div>
    </>
  );
}
