import type { Metadata } from "next";

import { PageHeading } from "@/components/editorial/page-heading";
import { ArrowUpRight } from "@/components/editorial/marks";
import { selectedProjects } from "./projects";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Selected work — Abdullah",
  description:
    "Production systems and side projects by Abdullah, a full-stack engineer.",
});

const WorkPage = () => {
  return (
    <div className="mx-auto w-full max-w-sheet px-5 pb-20 sm:px-8 lg:px-12">
      <PageHeading
        index="01"
        label="Work"
        title="Selected work."
        intro="Three production systems, recorded in full: the stack, the scale and every feature shipped."
      />

      <section className="mt-2">
        {selectedProjects.map((project, i) => (
          <article
            key={project.name}
            className="border-b border-line py-12 sm:py-16"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-[clamp(2.4rem,5vw,3.8rem)] font-medium leading-none tracking-[-0.045em]">
                  {project.name}
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                {project.context}
              </p>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <p className="max-w-measure text-[17px] leading-relaxed">
                {project.summary}
              </p>

              <div className="lg:text-right">
                <p className="font-mono text-[11px] leading-relaxed text-faint">
                  {project.stack}
                </p>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-link mt-4 inline-flex items-center gap-1.5 text-[13px]"
                >
                  View repository
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="mt-9 grid gap-px overflow-hidden border-y border-line sm:grid-cols-3">
              {project.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-paper py-5 sm:border-r sm:border-line sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
                >
                  <p className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-medium leading-none tracking-[-0.035em] text-accent-strong">
                    {stat.value}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-8 max-w-[82ch] space-y-3">
              {project.notes.map((note) => (
                <li
                  key={note}
                  className="flex gap-3 text-[13px] leading-relaxed text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.62em] h-1 w-1 shrink-0 bg-accent"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <p className="mt-10 text-[13px] text-muted">
        More builds at{" "}
        <a
          href="https://github.com/abdtriedcoding"
          target="_blank"
          rel="noopener noreferrer"
          className="u-link"
        >
          github.com/abdtriedcoding
        </a>
        .
      </p>
    </div>
  );
};

export default WorkPage;
