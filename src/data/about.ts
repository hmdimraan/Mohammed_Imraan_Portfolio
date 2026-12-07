import type { FocusPillar } from "@/types/portfolio";

export const ABOUT_SUMMARY =
  "I focus on shipping maintainable software across frontend state, relational and NoSQL data layers, asynchronous cloud workflows, and evaluated AI integrations.";

export const ABOUT_PILLARS: FocusPillar[] = [
  {
    title: "Full-Stack Engineering",
    description:
      "Building complete product workflows from responsive UI state to authenticated commerce APIs and deployment.",
    highlights: [
      "React, Redux & Angular user interfaces",
      "JWT authentication & role-based access control",
      "Payment checkout, media uploads & transactional emails",
    ],
  },
  {
    title: "Backend & Database Engineering",
    description:
      "Designing multi-domain REST services, cross-engine schema synchronization, and reliable relational or NoSQL persistence.",
    highlights: [
      "RESTful APIs across Node.js & ASP.NET Core",
      "Relational & NoSQL modeling across project workloads",
      "Automated SQL Server-to-MariaDB schema & data sync",
    ],
  },
  {
    title: "Applied AI & LLM Workflows",
    description:
      "Integrating language models and retrieval pipelines into production flows with strict validation and measured evaluation.",
    highlights: [
      "Schema-validated JSON extraction & tool use",
      "Hybrid TF-IDF, embedding & semantic ranking",
      "Consistency & relevance testing against datasets",
    ],
  },
  {
    title: "Cloud & Distributed Systems",
    description:
      "Decoupling latency-sensitive user endpoints from background processing with cloud queues, retries, and observability.",
    highlights: [
      "Event-driven AWS Lambda & API Gateway ingestion",
      "Asynchronous queueing with dead-letter recovery",
      "Partial batch-failure handling & structured logs",
    ],
  },
];
