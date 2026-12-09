import Link from "next/link";

import { ArrowUpRight } from "@/components/editorial/marks";
import { selectedProjects } from "@/app/(more)/work/projects";

const Home = () => {
  return (
    <div className="px-5 sm:px-8 lg:px-14 xl:px-20">
      <section className="pt-10 sm:pt-14 lg:pt-20">
        <h1 className="font-display text-[clamp(3.2rem,6.8vw,7rem)] leading-[0.95] tracking-[-0.045em]">
          <span className="reveal">
            <span style={{ "--d": 0 } as React.CSSProperties}>I build products</span>
          </span>
          <span className="reveal">
            <span className="italic" style={{ "--d": 1 } as React.CSSProperties}>
              end to end.
            </span>
          </span>
        </h1>

        <div
          className="fade-rise mt-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          style={{ "--d": 2 } as React.CSSProperties}
        >
          <p className="max-w-[48ch] text-[15px] leading-relaxed text-muted">
            Full-stack AI engineer in Gurugram, shipping TypeScript products
            end to end for US and UK clients: React and Next.js interfaces,
            NestJS APIs, PostgreSQL, and agents, RAG and streaming on top.
          </p>
          <p className="shrink-0 text-[12px] leading-relaxed text-faint sm:text-right">
            Available for full-time roles
            <br />
            Open to remote and relocation
          </p>
        </div>
      </section>

      <section aria-labelledby="selected-work" className="mt-14 sm:mt-16">
        <div className="flex items-baseline justify-between">
          <h2
            id="selected-work"
            className="font-display text-2xl tracking-[-0.02em]"
          >
            Selected work
          </h2>
          <Link href="/work" className="u-link text-[12px] text-muted">
            All work
          </Link>
        </div>
        <div className="mt-5 border-t border-line">
          {selectedProjects.map((project, i) => (
            <Link
              key={project.name}
              href="/work"
              className="group grid grid-cols-[2rem_1fr] items-baseline gap-x-4 gap-y-2 border-b border-line py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-6"
            >
              <span className="text-[10px] tabular-nums text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[1.7rem] leading-none tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent sm:text-[2.1rem]">
                  {project.name}
                </h3>
                <p className="mt-2 text-[12px] text-muted">{project.context}</p>
              </div>
              <div className="col-start-2 flex items-center justify-between gap-6 sm:col-start-auto sm:justify-end">
                <span className="hidden text-[11px] text-faint sm:block">
                  {project.stats[0].value} {project.stats[0].label}
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-accent transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 pb-8 sm:mt-16">
        <p className="max-w-[20ch] font-display text-[clamp(2.5rem,5.2vw,4.8rem)] leading-[1.02] tracking-[-0.04em]">
          Have a role in mind?{" "}
          <a href="mailto:siddabdullah46@gmail.com" className="u-link italic">
            Write to me.
          </a>
        </p>
      </section>
    </div>
  );
};

export default Home;
