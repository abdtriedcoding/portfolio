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
    <div className="px-5 pb-16 sm:px-8 lg:px-14 xl:px-20">
      <PageHeading
        index="03"
        title="The tools."
        intro="What I use in shipped work: the interface, the services behind it, and the checks that get it to production."
      />

      <section className="mt-14 border-t border-line sm:mt-20">
        {skillGroups.map((group, i) => (
          <div
            key={group.discipline}
            className="grid gap-2 border-b border-line py-6 lg:grid-cols-[2.5rem_12rem_1fr] lg:items-baseline lg:gap-8"
          >
            <span className="text-[10px] tabular-nums text-faint">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="font-display text-[1.5rem] leading-none tracking-[-0.02em]">
              {group.discipline}
            </h2>
            <p className="text-[13px] leading-relaxed text-muted">
              {group.tools}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default SkillsPage;
