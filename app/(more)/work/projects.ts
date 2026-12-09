export type ProjectStat = {
  value: string;
  label: string;
};

export type SelectedProject = {
  name: string;
  context: string;
  summary: string;
  stats: ProjectStat[];
  notes: string[];
  stack: string;
  href: string;
};

export const selectedProjects: SelectedProject[] = [
  {
    name: "Relay",
    context: "Open source · Multi-tenant B2B AI support",
    summary:
      "Multi-tenant B2B AI customer support platform, open source on GitHub.",
    stats: [
      { value: "500+", label: "documents indexed" },
      { value: "<250ms", label: "retrieval" },
      { value: "500–700ms", label: "to first token" },
    ],
    notes: [
      "Architected a multi-tenant B2B SaaS as a Turborepo monorepo (pnpm), decoupling 3 Next.js 15 apps (dashboard, embeddable widget, loader) that share internal TypeScript, backend and UI packages.",
      "Built a RAG knowledge base and AI support agent (Convex + OpenAI) that chunks and semantically indexes uploads so answers stay grounded in each organization's docs; tested on 500+ documents (~10,000+ chunks) with <250ms retrieval and ~500–700ms time-to-first-token via SSE streaming.",
      "Engineered organization-scoped RBAC, workspace isolation and tiered subscription billing via Clerk for multi-seat teams, plus a Bring-Your-Own-Key (BYOK) architecture on AWS Secrets Manager that keeps each tenant's Vapi voice credentials encrypted and isolated.",
      "Built a low-latency, reactive messaging experience on Convex, eliminating manual WebSocket state sync and race conditions across customer widgets and live operator dashboards.",
      "Built an agent-driven QA workflow: AI agents used Playwright MCP to test the running app end to end and verify their own changes; integrated Sentry tracing, real-time alerts and session replays.",
    ],
    stack:
      "Next.js 15 · React 19 · TypeScript · Turborepo · pnpm · Convex · Clerk · Vapi · AWS Secrets Manager · Tailwind CSS v4 · Docker · Playwright MCP · Sentry",
    href: "https://github.com/abdtriedcoding/relay",
  },
  {
    name: "Pegasus",
    context: "Client work · Events · London, UK",
    summary: "Equestrian event management platform for a client in London, UK.",
    stats: [
      { value: "3,000+", label: "registered users" },
      { value: "~1,000", label: "published events" },
      { value: "−30%", label: "largest contentful paint" },
    ],
    notes: [
      "Own the frontend on an 8-person team for a platform with 3,000+ registered users and ~1,000 published events (search, filtering, bookmarking, ticket purchases); cut LCP by ~30% (to ~1.8–2.1s) with route-level code splitting, lazy loading and query caching.",
      "Designed workspace-based multi-tenant architecture that keeps each organization's events, teams and data separate across workspaces.",
      "Built role-based onboarding for 7 participant types (organizers, exhibitors, riders, trainers, spectators, owners, guardians) that adapts the interface and permissions to each role.",
      "Delivered 8+ core NestJS REST API modules (auth/RBAC, registration and onboarding, user management, notifications, dashboards) plus event creation, publishing and registration end to end, including a multi-step exhibitor flow with draft saving, validation and resume-later support.",
      "Raised registration completion to ~72% (+15%) by refactoring multi-step form validation and state persistence; manage global client state with Zustand.",
      "Ship through GitHub Actions CI (ESLint, strict TypeScript, build checks on every PR) with Jest and React Testing Library tests on critical flows, mandatory peer review, pre-commit hooks and CodeRabbit-assisted PR reviews.",
    ],
    stack:
      "Next.js 15 · React 19 · TypeScript · NestJS · PostgreSQL · shadcn/ui · Resend",
    href: "https://github.com/abdtriedcoding",
  },
  {
    name: "EnergyHire",
    context: "Client work · Recruiting · Austin, TX",
    summary: "Energy recruiting marketplace for a client in Austin, TX.",
    stats: [
      { value: "62→94", label: "Lighthouse score" },
      { value: "+40%", label: "organic traffic" },
      { value: "~80%", label: "profiles auto-filled" },
    ],
    notes: [
      "Built GPT-4o + PDF resume parsing that auto-filled ~80% of candidate profiles, removing most manual data entry for ~1,000 users.",
      "Raised Lighthouse from 62 to 94 with Next.js SSR, JSON-LD structured data and sitemaps, growing organic traffic 40%.",
      "Built the REST APIs behind candidate and employer flows (profiles, job-posting wizard, job board, application tracking), then migrated the backend to Prisma ORM for type safety.",
      "Structured the job-posting wizard as a schema-validated multi-step form with autosaved drafts, and application tracking as cursor-paginated Prisma queries with optimistic stage updates, so recruiters move candidates between stages without page reloads.",
    ],
    stack:
      "Next.js · React · TypeScript · Node.js · Express · MongoDB · Prisma · Sanity CMS · GPT-4o",
    href: "https://github.com/abdtriedcoding",
  },
];
