import type { Metadata } from "next";

import { PageHeading } from "@/components/editorial/page-heading";
import { skillGroups } from "./data";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Skills — Abdullah",
  description:
    "The tools Abdullah uses across frontend, backend, data, AI and delivery.",
});

const SkillsPage = () => {
  return (
    <div className="mx-auto w-full max-w-sheet px-5 pb-20 sm:px-8 lg:px-12">
      <PageHeading
        index="03"
        label="Skills"
        title="The tools."
        intro="What I use in shipped work: the interface, the services behind it, and the checks that get it to production."
      />

      <section className="mt-2">
        {skillGroups.map((group, i) => (
          <div
            key={group.discipline}
            className="group grid gap-2 border-b border-line py-7 transition-colors hover:bg-paper-deep sm:px-3 lg:grid-cols-[3.5rem_14rem_1fr] lg:items-baseline lg:gap-8"
          >
            <span className="font-mono text-[11px] text-faint transition-colors group-hover:text-accent-strong">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="font-display text-[1.6rem] font-medium leading-none tracking-[-0.03em]">
              {group.discipline}
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-muted lg:mt-0">
              {group.tools}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default SkillsPage;
