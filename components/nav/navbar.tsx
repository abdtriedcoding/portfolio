"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Questions", href: "/faqs" },
  { name: "Tooling", href: "/uses" },
];

const NavBar = () => {
  const path = usePathname();

  if (path === "/") return null;

  return (
    <nav
      aria-label="Primary"
      className="flex items-center gap-4 overflow-x-auto whitespace-nowrap text-sm sm:gap-7"
    >
      {navItems.map(({ name, href }) => {
        const active = path === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={
              "inline-flex items-center gap-1.5 border-b-2 pb-1 " +
              (active
                ? "border-cobalt text-cobalt"
                : "border-transparent text-muted hover:border-cobalt hover:text-ink")
            }
          >
            {active && (
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 bg-coral"
              />
            )}
            {name}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavBar;
