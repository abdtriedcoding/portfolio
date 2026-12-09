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

function Status({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 text-[12px] text-bone ${className}`}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      Available for work
    </div>
  );
}

function Contacts({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] text-muted ${className}`}>
      {contacts.map((contact) => (
        <a
          key={contact.label}
          href={contact.href}
          target={contact.href.startsWith("http") ? "_blank" : undefined}
          rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="u-link inline-flex items-center gap-1"
        >
          {contact.label}
          {contact.href.startsWith("http") && <ArrowUpRight className="h-[9px] w-[9px]" />}
        </a>
      ))}
    </div>
  );
}

function ResumeButton() {
  return (
    <a
      href="/Abdullah_Resume_FullStack.pdf"
      download
      className="mt-6 flex items-center justify-between gap-3 border border-line px-3 py-2.5 text-[12px] text-bone transition-colors hover:border-accent hover:text-accent"
    >
      Download resume
      <ArrowDown className="h-3 w-3" />
    </a>
  );
}

export function Rail() {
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

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <aside className="flex shrink-0 flex-col border-b border-line lg:sticky lg:top-0 lg:h-screen lg:w-[19rem] lg:border-b-0 lg:border-r xl:w-[21rem]">
        <div className="flex items-center justify-between px-5 py-4 sm:px-8 lg:block lg:px-10 lg:pt-10">
          <Link href="/" className="group block" aria-label="Abdullah, home">
            <span className="block font-display text-[1.7rem] leading-none tracking-[-0.03em] lg:text-[2.4rem]">
              Abdullah
            </span>
            <span className="mt-1.5 hidden text-[12px] text-muted lg:block">
              Full-stack AI engineer
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-bone lg:hidden"
          >
            Menu
            <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
          </button>
        </div>

        <div className="hidden lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:px-10 lg:pb-10">
          <p className="mt-12 font-display text-[13px] italic text-faint">Index</p>
          <nav aria-label="Primary" className="mt-2">
            {sections.map((section) => {
              const active = isActive(section.href);
              return (
                <Link
                  key={section.href}
                  href={section.href}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-baseline gap-3 border-b py-3 transition-colors ${
                    active
                      ? "border-accent text-bone"
                      : "border-line text-muted hover:text-bone"
                  }`}
                >
                  <span
                    className={`w-5 shrink-0 text-[10px] tabular-nums transition-colors ${
                      active ? "text-accent" : "text-faint group-hover:text-accent"
                    }`}
                  >
                    {section.index}
                  </span>
                  <span className="font-display text-[1.3rem] leading-none tracking-[-0.01em]">
                    {section.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-10">
            <Status />
            <p className="mt-2.5 text-[12px] leading-relaxed text-muted">
              Gurugram, India
            </p>
            <Contacts className="mt-6" />
            <ResumeButton />
          </div>
        </div>
      </aside>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-[80] flex flex-col bg-ground px-5 py-4 transition-opacity duration-300 sm:px-8 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-[1.7rem] leading-none tracking-[-0.03em]">
            Abdullah
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-[12px] text-muted transition-colors hover:text-bone"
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
                className={`flex items-baseline gap-4 border-b py-4 ${
                  active ? "border-accent text-bone" : "border-line text-muted"
                }`}
              >
                <span className={`text-[10px] tabular-nums ${active ? "text-accent" : "text-faint"}`}>
                  {section.index}
                </span>
                <span className="font-display text-[2rem] leading-none tracking-[-0.02em]">
                  {section.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-10">
          <Status />
          <p className="mt-2.5 text-[12px] leading-relaxed text-muted">
            Gurugram, India
            <br />
            Open to remote and relocation
          </p>
          <Contacts className="mt-5" />
          <ResumeButton />
        </div>
      </div>
    </>
  );
}
