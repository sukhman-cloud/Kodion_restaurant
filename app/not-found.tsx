
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Kodion Softwares",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="md:min-h-screen h-[600px] flex items-center justify-center 
      bg-gradient-to-br from-orange-50 via-pink-50 to-yellow-50
      dark:from-[#0f172a] dark:via-[#111827] dark:to-[#020617]
      px-6 relative overflow-hidden transition-colors duration-500">

      <div className="absolute w-[600px] h-[600px] bg-orange-200/30 
        dark:bg-orange-500/10 rounded-full blur-3xl top-[-100px] right-[-100px]" />

      <div className="absolute w-[400px] h-[400px] bg-yellow-200/30 
        dark:bg-yellow-500/10 rounded-full blur-3xl bottom-[-100px] left-[-100px]" />

      <div className="relative text-center max-w-xl">

        <h1 className="md:text-8xl text-6xl font-bold 
          bg-gradient-to-r from-orange-500 to-yellow-500 
          bg-clip-text text-transparent mb-4">
          404
        </h1>

        <h2 className="md:text-3xl text-2xl font-semibold 
          text-gray-800 dark:text-gray-100 mb-3">
          Page Not Found
        </h2>

        <p className="text-gray-600 md:text-xl text-md dark:text-gray-400 mb-8">
          Looks like this page doesn&apos;t exist anymore.
          Let&apos;s get you back home.
        </p>

        <Link
          href="/"
          className="inline-block px-8 py-3 rounded-xl 
          bg-gradient-to-r from-orange-500 to-yellow-500
          text-white font-semibold shadow-lg
          hover:scale-105 transition"
        >
          Back to Home
        </Link>

      </div>
    </div>
  );
}