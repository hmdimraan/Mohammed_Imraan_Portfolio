import type { FocusPillar } from "@/types/portfolio";

export const ABOUT_SUMMARY =
  "I am a Computer Science and Engineering undergraduate at the Indian Institute of Information Technology, Tiruchirappalli (2023–2027), focused on designing and shipping reliable full-stack applications, RESTful services, and applied AI systems.";

export const ABOUT_PILLARS: FocusPillar[] = [
  {
    title: "Full-Stack Web Engineering",
    description:
      "End-to-end delivery across frontend state management, backend REST APIs, relational and NoSQL schemas, authentication, and production deployments.",
    highlights: [
      "React.js, Next.js, Angular, Redux Toolkit",
      "Node.js, Express.js, Flask, ASP.NET Core",
      "JWT authentication & role-based access control",
    ],
  },
  {
    title: "Applied AI & LLM Workflows",
    description:
      "Integrating LLMs and retrieval systems into real product flows with structured outputs, tool calling, semantic search, and empirical evaluation.",
    highlights: [
      "Structured JSON schemas & prompt engineering",
      "TF-IDF, embeddings, RAG & hybrid ranking",
      "Consistency & relevance evaluation across test datasets",
    ],
  },
  {
    title: "Serverless & Event-Driven Cloud",
    description:
      "Building resilient asynchronous backends on AWS with infrastructure-as-code, dead-letter queues, and observability.",
    highlights: [
      "AWS Lambda, API Gateway, SQS, DynamoDB",
      "AWS SAM, CloudWatch & partial batch-failure handling",
      "Stripe, Cloudinary & Nodemailer integrations",
    ],
  },
  {
    title: "Computer Science Fundamentals",
    description:
      "Backed by consistent competitive programming practice and core undergraduate coursework applied directly to production systems.",
    highlights: [
      "300+ LeetCode problems solved in C++",
      "1656 LeetCode contest rating",
      "DSA, OOP, DBMS, Operating Systems & Networks",
    ],
  },
];
