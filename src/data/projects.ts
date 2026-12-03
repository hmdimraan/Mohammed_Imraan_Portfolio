import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "foodflow",
    title: "FoodFlow",
    subtitle: "AI Food Ordering App · Internship Project",
    badge: "MERN + LLM",
    description:
      "Full-stack food ordering platform featuring centralized Redux state management, 5-domain REST APIs, Stripe checkout, and schema-validated LLM workflows.",
    technologies: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT / RBAC",
      "Stripe",
      "Cloudinary",
      "Nodemailer",
      "Vercel",
    ],
    contributions: [
      "Built centralized state and RESTful APIs covering users, restaurants, menus, cart, and orders.",
      "Implemented JWT-protected routes, role-based access control, Stripe payments, coupons, Cloudinary media, and Nodemailer notifications.",
      "Engineered 2 LLM workflows (tool use, context memory, structured JSON) for 5-attribute food metadata and review sentiment/topic analysis.",
    ],
    results: [
      "5 RESTful API domains integrated end to end",
      "5 schema-validated metadata attributes generated per item",
      "Evaluated on a 560-review dataset across 8 restaurants",
    ],
    githubUrl: "https://github.com/hmdimraan/FoodDeliveryApp",
    liveDemoUrl: "https://food-delivery-emqd5n3d5-hmdimraan.vercel.app/",
  },
  {
    id: "shopsphere",
    title: "ShopSphere",
    subtitle: "AI-Powered Full-Stack E-Commerce Platform",
    badge: "Multi-Service + AI",
    description:
      "Multi-service e-commerce architecture combining Angular, ASP.NET Core, SQL Server, and Python/Flask AI services for semantic discovery and hybrid recommendations.",
    technologies: [
      "Python",
      "Flask",
      "Angular",
      "ASP.NET Core",
      "C#",
      "TypeScript",
      "Entity Framework Core",
      "SQL Server",
    ],
    contributions: [
      "Engineered Flask AI microservices, ASP.NET Core REST APIs, SQL Server persistence, and Angular UI covering search, cart, checkout, orders, reviews, payments, inventory, and PDF invoices.",
      "Built a hybrid recommendation and retrieval engine combining 4 signals (content similarity, user behaviour, bought-together, trending) via TF-IDF, embeddings, and cosine similarity.",
      "Implemented JWT authentication, RBAC across full order/refund lifecycles, CORS, and deployment workflows.",
    ],
    results: [
      "85%+ recommendation relevance across 30 test cases",
      "4-signal hybrid retrieval over a dynamic product index",
      "Deployed with a 90+ Lighthouse Performance score",
    ],
    githubUrl: "https://github.com/hmdimraan/ShopSphere",
    liveDemoUrl: "https://ecommerce-web-hmdimraan.vercel.app/",
  },
  {
    id: "feedback-intelligence",
    title: "Feedback Intelligence",
    subtitle: "Serverless AI Backend",
    badge: "AWS Serverless",
    description:
      "Event-driven AWS serverless pipeline that validates customer feedback asynchronously and extracts structured sentiment insights via an LLM API.",
    technologies: [
      "Node.js",
      "AWS Lambda",
      "API Gateway",
      "SQS",
      "DynamoDB",
      "CloudWatch",
      "AWS SAM",
      "LLM API",
    ],
    contributions: [
      "Designed an event-driven ingestion pipeline where API Gateway and Lambda validate feedback and publish asynchronously to SQS.",
      "Implemented an SQS-triggered worker Lambda invoking an LLM API for sentiment and structured insights stored in DynamoDB.",
      "Defined AWS SAM infrastructure with dead-letter queues (DLQ), partial batch-failure reporting, and CloudWatch monitoring.",
    ],
    results: [
      "Async decoupling with SQS + DLQ fault tolerance",
      "Partial batch-failure reporting configured in AWS SAM",
      "Verified with 9 passing automated tests",
    ],
    githubUrl: "https://github.com/hmdimraan/Feedback-Intelligence-Serverless",
    liveDemoUrl: null,
  },
];
