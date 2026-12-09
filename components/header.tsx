"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Navbar from "@/components/nav/navbar";

export const Header = () => {
  const path = usePathname();

  if (path === "/") return null;

  return (
    <header className="flex flex-col gap-5 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between">
      <Link
        href="/"
        className="editorial-link font-display text-xl hover:text-cobalt"
      >
        Home
      </Link>
      <Navbar />
    </header>
  );
};
