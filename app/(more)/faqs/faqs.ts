export interface FaqTypes {
  question: string;
  answer: string;
}

export const faqs: FaqTypes[] = [
  {
    question: "How much experience do you have?",
    answer:
      "Two years and seven months of professional work as of December 2026: Frontend Developer at Cyper Studio from May 2024, then Software Engineer at Innostax Technologies from February 2025.",
  },
  {
    question: "Which part of the stack do you own?",
    answer:
      "Both sides. React and Next.js interfaces in TypeScript, the NestJS or Node APIs behind them, PostgreSQL data models, and the AI layer: RAG, agents and streaming. On Pegasus I own the frontend and the multi-tenant workspace architecture.",
  },
  {
    question: "What AI work have you shipped?",
    answer:
      "At Relay I built a RAG knowledge base over 500+ documents with under 250ms retrieval, streaming answers at 500–700ms to first token. At EnergyHire, GPT-4o and PDF parsing auto-filled about 80 percent of candidate profiles.",
  },
  {
    question: "Which AI tools do you use?",
    answer:
      "I build with the OpenAI API and Vercel AI SDK, and work with agents, MCP and tool calling. Day to day I use Claude, Cursor, OpenCode, Codex and GitHub Copilot as coding assistants.",
  },
  {
    question: "Where are you based, and can you relocate?",
    answer:
      "Gurugram, India. Open to remote work and relocation. I can work in India without sponsorship; roles outside India need visa sponsorship.",
  },
  {
    question: "When can you start?",
    answer: "Immediately. My notice period is zero.",
  },
  {
    question: "Can I see your resume?",
    answer:
      "Yes. <a class='editorial-link' href='/Abdullah_Resume_FullStack.pdf' download>Download the full-stack resume</a>, or connect on <a class='editorial-link' target='_blank' rel='noopener noreferrer' href='https://www.linkedin.com/in/abdullahsidd/'>LinkedIn</a> if you would like to talk first.",
  },
];
