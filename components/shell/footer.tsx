import Link from "next/link";

import { ArrowUpRight } from "@/components/editorial/marks";

const index = [
  { label: "Selected work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Questions", href: "/faqs" },
];

const elsewhere = [
  { label: "Résumé", href: "/Abdullah_Resume_FullStack.pdf", download: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdullahsidd/", download: false },
  { label: "GitHub", href: "https://github.com/abdtriedcoding", download: false },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-sheet px-5 pb-8 pt-12 sm:px-8 lg:px-12 lg:pt-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_0.75fr_0.75fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Get in touch
            </p>
            <a
              href="mailto:siddabdullah46@gmail.com"
              className="u-link mt-4 inline-block font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium leading-tight tracking-[-0.035em]"
            >
              siddabdullah46@gmail.com
            </a>
            <p className="mt-4 max-w-[34ch] text-[13px] leading-relaxed text-muted">
              Open to full-time roles, remote or on-site. I reply fast.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Index
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              {index.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted transition-colors hover:text-accent-strong">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              {elsewhere.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    download={item.download}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent-strong"
                  >
                    {item.label}
                    {item.href.startsWith("http") ? (
                      <ArrowUpRight className="h-[9px] w-[9px]" />
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-5 font-mono text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Abdullah</p>
          <p>Gurugram, India · Full-stack AI engineer</p>
        </div>
      </div>
    </footer>
  );
}
