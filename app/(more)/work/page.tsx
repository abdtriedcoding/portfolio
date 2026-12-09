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
    <div className="px-5 pb-16 sm:px-8 lg:px-14 xl:px-20">
      <PageHeading
        index="01"
        title="Selected work."
        intro="Three production systems, recorded in full: the stack, the scale and every feature shipped."
      />

      <section className="mt-14 border-t border-line sm:mt-20">
        {selectedProjects.map((project, i) => (
          <article
            key={project.name}
            className="border-b border-line py-10 sm:py-12"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="flex items-baseline gap-4">
                <span className="text-[10px] tabular-nums text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-none tracking-[-0.035em]">
                  {project.name}
                </h2>
              </div>
              <p className="hidden max-w-[22ch] text-right text-[11px] leading-relaxed text-muted sm:block">
                {project.context}
              </p>
            </div>
            <p className="mt-3 text-[11px] text-muted sm:hidden">
              {project.context}
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
              <div>
                <p className="max-w-measure text-[15px] leading-relaxed">
                  {project.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {project.stats.map((stat) => (
                    <p key={stat.label} className="text-[11px] text-faint">
                      <span className="font-display text-[1.15rem] text-accent">
                        {stat.value}
                      </span>{" "}
                      {stat.label}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:text-right">
                <p className="text-[11px] leading-relaxed text-faint">
                  {project.stack}
                </p>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-link mt-3 inline-flex items-center gap-1.5 text-[11px] text-muted"
                >
                  View repository
                  <ArrowUpRight className="h-2.5 w-2.5" />
                </a>
              </div>
            </div>

            <ul className="mt-7 max-w-[82ch] space-y-3 border-t border-line pt-6">
              {project.notes.map((note) => (
                <li
                  key={note}
                  className="flex gap-3 text-[13px] leading-relaxed text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.65em] h-px w-3 shrink-0 bg-accent opacity-60"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <p className="mt-10 text-[12px] text-muted">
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
