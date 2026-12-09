export type SkillGroup = {
  discipline: string;
  tools: string;
};

export const skillGroups: SkillGroup[] = [
  {
    discipline: "Languages",
    tools: "TypeScript, JavaScript (ES6+), HTML5, CSS3",
  },
  {
    discipline: "Frontend",
    tools:
      "React, Next.js (App Router, SSR, SSG, ISR), Tailwind CSS, shadcn/ui, TanStack Query, Redux Toolkit, Zustand, Core Web Vitals, SEO, accessibility",
  },
  {
    discipline: "Backend",
    tools:
      "Node.js, NestJS, Express, REST APIs, Clerk, Better Auth, RBAC, multi-tenant architecture",
  },
  {
    discipline: "Databases",
    tools: "PostgreSQL, MongoDB, Prisma ORM, Convex",
  },
  {
    discipline: "AI and agents",
    tools:
      "OpenAI API (GPT-4o), Vercel AI SDK, RAG, AI agents, MCP, SSE streaming, tool calling",
  },
  {
    discipline: "Cloud and tools",
    tools:
      "Docker, AWS Secrets Manager, GitHub Actions, Vercel, Railway, Turborepo, Sentry, Git, Jest, React Testing Library, Playwright, CodeRabbit, Sanity CMS, Resend",
  },
  {
    discipline: "AI-assisted development",
    tools: "Claude, Cursor, OpenCode, Codex, GitHub Copilot",
  },
];
