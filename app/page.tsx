import type { CSSProperties } from "react";
import Link from "next/link";

import { ArrowDown, ArrowUpRight } from "@/components/editorial/marks";

const indexRows = [
  {
    index: "01",
    label: "Selected work",
    href: "/work",
    note: "Relay, Pegasus and EnergyHire. Production systems, stacks and measured results.",
  },
  {
    index: "02",
    label: "About",
    href: "/about",
    note: "Roles at Innostax and Cyper Studio, education and recognition.",
  },
  {
    index: "03",
    label: "Skills",
    href: "/skills",
    note: "The tools behind the shipped work, from interface to AI.",
  },
  {
    index: "04",
    label: "Questions",
    href: "/faqs",
    note: "Direct answers on experience, stack, location and start date.",
  },
];

const Home = () => {
  return (
    <div className="mx-auto w-full max-w-sheet px-5 pb-16 sm:px-8 lg:px-12">
      <section className="pt-12 sm:pt-16 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.45fr_0.55fr] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
              Full-stack AI engineer
            </p>

            <h1 className="mt-7 font-display text-[clamp(3rem,7.4vw,6.6rem)] font-medium leading-[0.92] tracking-[-0.05em]">
              <span className="reveal">
                <span>I build AI products</span>
              </span>
              <span className="reveal">
                <span className="text-accent" style={{ "--d": 1 } as CSSProperties}>
                  end to end.
                </span>
              </span>
            </h1>

            <p
              className="fade-rise mt-8 max-w-[52ch] text-[16px] leading-relaxed text-muted"
              style={{ "--d": 2 } as CSSProperties}
            >
              Full-stack AI engineer in Gurugram, shipping TypeScript products
              for US and UK clients: React and Next.js interfaces, NestJS APIs,
              PostgreSQL, and RAG, agents and streaming on top.
            </p>

            <div
              className="fade-rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
              style={{ "--d": 3 } as CSSProperties}
            >
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 bg-ink px-5 py-3 text-[13px] font-medium text-paper transition-colors hover:bg-accent-strong"
              >
                See selected work
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="/Abdullah_Resume_FullStack.pdf"
                download
                className="u-link inline-flex items-center gap-1.5 text-[13px]"
              >
                Download résumé
                <ArrowDown className="h-3 w-3" />
              </a>
            </div>
          </div>

          <aside
            className="fade-rise border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
            style={{ "--d": 2 } as CSSProperties}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Status
            </p>
            <p className="mt-3 flex items-center gap-2.5 text-[14px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-dot bg-accent" />
                <span className="relative inline-flex h-2 w-2 bg-accent" />
              </span>
              Available for full-time roles
            </p>

            <dl className="mt-7 grid gap-5 border-t border-line pt-6">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                  Based in
                </dt>
                <dd className="mt-1.5 text-[14px]">Gurugram, India</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                  Working style
                </dt>
                <dd className="mt-1.5 text-[14px]">Remote or relocation</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                  Experience
                </dt>
                <dd className="mt-1.5 text-[14px]">2 yrs 7 mos in production</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section aria-labelledby="index-heading" className="mt-20 sm:mt-28">
        <div className="flex items-baseline justify-between pb-4">
          <h2
            id="index-heading"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
          >
            Index
          </h2>
          <span className="font-mono text-[11px] text-faint">
            Four sections
          </span>
        </div>

        <div className="border-t border-line">
          {indexRows.map((row, i) => (
            <Link
              key={row.href}
              href={row.href}
              className="stagger-row group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-4 border-b border-line py-6 transition-colors hover:bg-paper-deep sm:grid-cols-[3.5rem_1fr_minmax(0,22rem)_auto] sm:gap-x-8 sm:px-3 sm:py-7"
              style={{ "--i": i } as CSSProperties}
            >
              <span className="font-mono text-[11px] text-faint transition-colors group-hover:text-accent-strong">
                {row.index}
              </span>
              <span className="font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] transition-colors group-hover:text-accent-strong">
                {row.label}
              </span>
              <span className="col-start-2 row-start-2 mt-2 text-[13px] leading-relaxed text-muted sm:col-start-3 sm:row-start-1 sm:mt-0 sm:text-right">
                {row.note}
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
