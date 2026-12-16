import type { Metadata } from "next";

import { PageHeading } from "@/components/editorial/page-heading";
import { PlusMark } from "@/components/editorial/marks";
import { faqs } from "./faqs";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Questions — Abdullah",
  description:
    "Direct answers about experience, stack, location, availability and how to reach Abdullah.",
});

const FaqsPage = () => {
  return (
    <div className="mx-auto w-full max-w-sheet px-5 pb-20 sm:px-8 lg:px-12">
      <PageHeading
        index="04"
        label="Questions"
        title="Direct answers."
        intro="The questions recruiters ask most, answered from the record."
      />

      <section className="mt-2">
        {faqs.map((faq, i) => (
          <details key={faq.question} className="group border-b border-line">
            <summary className="flex items-start justify-between gap-6 py-6 transition-colors hover:bg-paper-deep sm:px-3">
              <span className="flex gap-4 sm:gap-5">
                <span className="pt-2 font-mono text-[11px] text-faint transition-colors group-hover:text-accent-strong">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[1.4rem] font-medium leading-[1.15] tracking-[-0.025em] sm:text-[1.9rem]">
                  {faq.question}
                </span>
              </span>
              <span className="mt-2 shrink-0 text-accent-strong">
                <PlusMark />
              </span>
            </summary>
            <div
              className="max-w-measure pb-8 text-[13px] leading-relaxed text-muted sm:pl-[3.4rem] sm:text-[15px]"
              dangerouslySetInnerHTML={{ __html: faq.answer }}
            />
          </details>
        ))}
      </section>

      <p className="mt-9 text-[13px] text-muted">
        Anything else?{" "}
        <a href="mailto:siddabdullah46@gmail.com" className="u-link">
          Write to me
        </a>
        .
      </p>
    </div>
  );
};

export default FaqsPage;
