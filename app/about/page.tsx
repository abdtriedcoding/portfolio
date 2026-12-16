import type { Metadata } from "next";

import { PageHeading } from "@/components/editorial/page-heading";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "About — Abdullah",
  description:
    "Full-stack engineer with two years and seven months shipping TypeScript products for US and UK clients. Roles, education and awards.",
});

const roles = [
  {
    company: "Innostax Technologies LLC",
    title: "Software Engineer (SDE 1)",
    period: "Feb 2025 — Present",
    place: "Gurugram, India",
    project: "Pegasus, equestrian event platform for a client in London",
    stack:
      "Next.js 15 · React 19 · TypeScript · NestJS · PostgreSQL · shadcn/ui · Zustand · Resend",
    points: [
      "Own the frontend on an eight-person team for a platform with 3,000+ registered users and about 1,000 published events, covering search, filtering, bookmarks and ticket purchases; cut LCP by about 30 percent to 1.8–2.1s.",
      "Designed workspace-based multi-tenant architecture that keeps each organization's events, teams and data separate across workspaces.",
      "Built role-based onboarding for seven participant types and delivered eight or more core NestJS REST modules covering auth, registration, users, notifications and dashboards, plus event publishing end to end.",
      "Raised registration completion to about 72 percent (+15 percent) by refactoring multi-step validation and state persistence, and manage global client state with Zustand.",
    ],
  },
  {
    company: "Cyper Studio",
    title: "Frontend Developer",
    period: "May 2024 — Jan 2025",
    place: "Noida, India",
    project: "EnergyHire, energy recruiting marketplace for a client in Austin",
    stack:
      "Next.js · React · TypeScript · Node.js · Express · MongoDB · Prisma · Sanity CMS · GPT-4o",
    points: [
      "Built GPT-4o and PDF resume parsing that auto-filled about 80 percent of candidate profiles, removing most manual data entry for roughly 1,000 users.",
      "Raised Lighthouse from 62 to 94 with Next.js SSR, JSON-LD structured data and sitemaps, growing organic traffic by 40 percent.",
      "Built the REST APIs behind candidate and employer flows (profiles, job-posting wizard, job board, application tracking), then migrated the backend to Prisma ORM for type safety.",
      "Structured the job-posting wizard as a schema-validated multi-step form with autosaved drafts, and application tracking as cursor-paginated Prisma queries with optimistic stage updates.",
    ],
  },
];

const AboutPage = () => {
  return (
    <div className="mx-auto w-full max-w-sheet px-5 pb-20 sm:px-8 lg:px-12">
      <PageHeading
        index="02"
        label="About"
        title="The record."
        intro="Full-stack engineer with two years and seven months in production, shipping TypeScript products end to end for US and UK clients. I take a product from the React interface through the NestJS API down to PostgreSQL, then build the AI layer on top: RAG, agents and streaming. I stay for the measurement."
      />

      <section aria-labelledby="employment" className="mt-14 sm:mt-20">
        <div className="flex items-baseline justify-between border-b border-line pb-4">
          <h2
            id="employment"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
          >
            Employment
          </h2>
          <span className="font-mono text-[11px] text-faint">2024 — now</span>
        </div>

        {roles.map((role, i) => (
          <article
            key={role.company}
            className="grid gap-7 border-b border-line py-9 sm:py-11 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
          >
            <div>
              <span className="font-mono text-[11px] text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
                {role.company}
              </h3>
              <p className="mt-3 text-[14px] text-ink">{role.title}</p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-strong">
                {role.period}
              </p>
              <p className="mt-1.5 text-[12px] text-muted">{role.place}</p>
            </div>
            <div>
              <p className="border-l-2 border-accent pl-4 text-[14px] leading-relaxed">
                {role.project}
              </p>
              <ul className="mt-5 space-y-3">
                {role.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-[13px] leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.62em] h-1 w-1 shrink-0 bg-accent"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-3 font-mono text-[11px] leading-relaxed text-faint">
                {role.stack}
              </p>
            </div>
          </article>
        ))}
      </section>

      <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-16">
        <div className="border-t border-line pt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            Education
          </p>
          <p className="mt-3 font-display text-[1.35rem] font-medium tracking-[-0.02em]">
            B.Tech, Computer Science Engineering
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            Sharda University, Greater Noida, UP, 2021–2025, CGPA 8.6/10
          </p>
        </div>
        <div className="border-t border-line pt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            Recognition
          </p>
          <p className="mt-3 text-[14px] leading-relaxed">
            Star Performer Award, 2025, Innostax Technologies.{" "}
            <a
              href="https://drive.google.com/file/d/1TzlXOuan2YGH3HgY9wBuYm76JKBpGNU4/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="u-link"
            >
              Certificate
            </a>
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            Winner, Stage 1, Google “Solving for India” Hackathon, 2023, Sharda
            University.{" "}
            <a
              href="https://drive.google.com/file/d/1y2vbl2pwTKLPHVvtmhXR0Hb5nfmjPMka/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="u-link"
            >
              Certificate
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
