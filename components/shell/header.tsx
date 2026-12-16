"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ArrowDown, ArrowUpRight } from "@/components/editorial/marks";

const sections = [
  { index: "01", label: "Selected work", href: "/work" },
  { index: "02", label: "About", href: "/about" },
  { index: "03", label: "Skills", href: "/skills" },
  { index: "04", label: "Questions", href: "/faqs" },
];

const contacts = [
  { label: "Email", href: "mailto:siddabdullah46@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdullahsidd/" },
  { label: "GitHub", href: "https://github.com/abdtriedcoding" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-sheet items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group flex items-baseline gap-2"
            aria-label="Abdullah, home"
          >
            <span className="font-display text-[1.4rem] font-semibold leading-none tracking-[-0.04em]">
              Abdullah
            </span>
            <span className="h-1.5 w-1.5 translate-y-[-2px] bg-accent transition-transform group-hover:scale-125" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {sections.map((section) => {
              const active = isActive(section.href);
              return (
                <Link
                  key={section.href}
                  href={section.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-[13px] transition-colors ${
                    active
                      ? "font-medium text-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {section.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[22px] left-0 h-[2px] w-full bg-accent"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/Abdullah_Resume_FullStack.pdf"
              download
              className="hidden items-center gap-2 border border-ink px-3.5 py-1.5 text-[12px] font-medium transition-colors hover:bg-ink hover:text-paper sm:inline-flex"
            >
              Résumé
              <ArrowDown className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-ink md:hidden"
            >
              Menu
              <span aria-hidden="true" className="flex w-4 flex-col gap-[4px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-paper px-5 py-5 sm:px-8 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-baseline gap-2">
            <span className="font-display text-[1.4rem] font-semibold leading-none tracking-[-0.04em]">
              Abdullah
            </span>
            <span className="h-1.5 w-1.5 translate-y-[-2px] bg-accent" />
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-[13px] text-muted transition-colors hover:text-ink"
          >
            Close
          </button>
        </div>

        <nav aria-label="Primary mobile" className="mt-10 border-t border-line">
          {sections.map((section) => {
            const active = isActive(section.href);
            return (
              <Link
                key={section.href}
                href={section.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className="flex items-baseline gap-4 border-b border-line py-4"
              >
                <span
                  className={`font-mono text-[11px] ${
                    active ? "text-accent-strong" : "text-faint"
                  }`}
                >
                  {section.index}
                </span>
                <span
                  className={`font-display text-[2rem] font-medium leading-none tracking-[-0.035em] ${
                    active ? "text-accent-strong" : "text-ink"
                  }`}
                >
                  {section.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-10">
          <p className="flex items-center gap-2 text-[13px] text-ink">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot bg-accent" />
              <span className="relative inline-flex h-1.5 w-1.5 bg-accent" />
            </span>
            Available for full-time roles
          </p>
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
            Gurugram, India · Open to remote and relocation
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-muted">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  contact.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="u-link inline-flex items-center gap-1"
              >
                {contact.label}
                {contact.href.startsWith("http") ? (
                  <ArrowUpRight className="h-[9px] w-[9px]" />
                ) : null}
              </a>
            ))}
          </div>
          <a
            href="/Abdullah_Resume_FullStack.pdf"
            download
            className="mt-6 flex items-center justify-between gap-3 border border-ink px-4 py-3 text-[13px] font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            Download résumé
            <ArrowDown className="h-3 w-3" />
          </a>
        </div>
      </div>
    </>
  );
}
