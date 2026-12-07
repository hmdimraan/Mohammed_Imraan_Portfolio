import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "foodflow",
    title: "FoodFlow",
    subtitle: "AI Food Ordering App · Internship Project",
    badge: "MERN + LLM",
    categories: ["Full Stack", "Frontend", "Backend", "AI"],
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
    caseStudy: {
      architectureSummary:
        "End-to-end MERN application pairing a React.js + Redux Toolkit client store with modular Express.js / MongoDB RESTful endpoints across 5 core commerce domains (users, restaurants, menus, cart, orders) and two schema-validated LLM workflows.",
      implementationHighlights: [
        "Centralized frontend state management with Redux Toolkit for synchronized cart, menu, and order flows.",
        "JWT-protected routes with role-based access control (RBAC) across customer and administrative actions.",
        "Asynchronous third-party integrations for Stripe payments, coupon validation, Cloudinary image storage, Nodemailer emails, and Vercel deployment.",
        "Two LLM pipelines using prompt engineering, tool use, context memory, and structured JSON output for 5-attribute food metadata (including tags and allergens) and review sentiment/summary/topic extraction.",
      ],
      engineeringDecisions: [
        "Enforced strict schema validation across LLM JSON outputs so generated tags and allergens integrate reliably into menu storage.",
        "Evaluated LLM output consistency and relevance across a 560-review dataset spanning 8 restaurants.",
      ],
    },
  },
  {
    id: "shopsphere",
    title: "ShopSphere",
    subtitle: "AI-Powered Full-Stack E-Commerce Platform",
    badge: "Multi-Service + AI",
    categories: ["Full Stack", "Frontend", "Backend", "AI"],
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
    caseStudy: {
      architectureSummary:
        "Polyglot multi-service e-commerce platform separating the Angular TypeScript storefront from ASP.NET Core (C# / Entity Framework Core / SQL Server) transactional APIs and Python/Flask AI recommendation and semantic search microservices.",
      implementationHighlights: [
        "Transactional ASP.NET Core REST APIs backed by Microsoft SQL Server for catalog search, cart, checkout, inventory, order lifecycle, cancellation, refunds, and PDF invoice generation.",
        "Python/Flask AI service performing TF-IDF indexing, vector embeddings, and cosine similarity over a dynamic product index.",
        "Hybrid ranking blending 4 retrieval signals: content similarity, user behaviour, bought-together co-occurrence, and trending signals.",
        "JWT authentication, RBAC authorization, CORS policy configuration, and environment-based deployment setup.",
      ],
      engineeringDecisions: [
        "Decoupled Python AI inference from transactional ASP.NET Core endpoints so recommendation updates scale independently of SQL Server commerce workflows.",
        "Validated hybrid recommendation quality at 85%+ relevance across 30 test cases while achieving a 90+ Lighthouse Performance score.",
      ],
    },
  },
  {
    id: "databasesync",
    title: "DatabaseSync",
    subtitle: "SQL Server to MariaDB Schema & Data Sync Engine",
    badge: ".NET 10 · C# · Sync",
    categories: ["Backend"],
    description:
      "Automated SQL Server to MariaDB synchronization console tool in C# (.NET 10) providing cross-engine schema diffing, type mapping, SHA-256 table hashing, and full-refresh data loading.",
    technologies: [
      "C#",
      ".NET 10",
      "Microsoft SQL Server",
      "MariaDB",
      "Microsoft.Data.SqlClient",
      "MySql.Data",
      "SHA-256",
      "Newtonsoft.Json",
    ],
    contributions: [
      "Built automated table and column discovery from SQL Server (GetAllTables stored procedure and INFORMATION_SCHEMA.COLUMNS) paired with dynamic MariaDB DDL reconciliation.",
      "Engineered cross-engine type mapping, InnoDB/utf8mb4 table creation, column add/drop alteration, and primary key (Id, *ID, MigrationId) AUTO_INCREMENT mapping.",
      "Implemented deterministic pipe-delimited row serialization with SHA-256 table hashing persisted to JSON (TableHashes.json), full-refresh table sync, and timestamped execution logging.",
    ],
    results: [
      "Automated cross-engine schema alignment (CREATE / ALTER / DROP) from SQL Server to MariaDB",
      "Deterministic SHA-256 table content hash tracking persisted across runs in TableHashes.json",
      "Configuration-driven execution (appsettings.json) with timestamped error and audit logging",
    ],
    githubUrl: "https://github.com/hmdimraan/DatabaseSync",
    liveDemoUrl: null,
    caseStudy: {
      architectureSummary:
        "Modular C# (.NET 10) console synchronization pipeline separating SQL Server metadata/data extraction (SqlServerService) and MariaDB execution (MariaDbService) across two orchestrated stages: SchemaComparer for DDL alignment and DataSynchronizer for SHA-256 table hashing and full-refresh row replication.",
      implementationHighlights: [
        "SchemaComparer inspects SQL Server INFORMATION_SCHEMA metadata to create missing MariaDB tables (InnoDB, utf8mb4), remove obsolete tables, add/drop mismatched columns, and translate SQL Server types (int, bigint, bit, decimal, datetime2, nvarchar, uniqueidentifier).",
        "DataSynchronizer deterministically serializes DataTable rows (normalizing DBNull and DateTime values), computes SHA-256 hex digests, persists hashes via HashStorage into Hashes/TableHashes.json, and performs TRUNCATE TABLE + type-safe INSERT batches.",
        "Program.cs loads appsettings.json bindings via Microsoft.Extensions.Configuration and wraps execution with timestamped Logger output written to Logs/SyncLogs.txt.",
      ],
      engineeringDecisions: [
        "Isolated DDL schema alignment before row replication so column additions, drops, and mapped MariaDB types match source records prior to insertion.",
        "Combined SHA-256 table hash persistence with active full-refresh table replacement to maintain target data consistency when source rows or schemas evolve.",
      ],
    },
  },
  {
    id: "feedback-intelligence",
    title: "Feedback Intelligence",
    subtitle: "Serverless AI Backend",
    badge: "AWS Serverless",
    categories: ["Backend", "AI"],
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
    caseStudy: {
      architectureSummary:
        "Event-driven AWS serverless processing architecture defined in AWS SAM, decoupling synchronous HTTP ingestion (API Gateway + Lambda) from downstream LLM sentiment analysis via Amazon SQS and DynamoDB persistence.",
      implementationHighlights: [
        "API Gateway routes incoming feedback payloads to a Node.js ingestion Lambda that validates requests and enqueues messages onto SQS.",
        "SQS-triggered worker Lambda calls an external LLM API to extract structured sentiment insights and writes results into DynamoDB.",
        "Configured Dead-Letter Queues (DLQ), SQS partial batch-failure reporting, and Amazon CloudWatch logging/monitoring in AWS SAM.",
      ],
      engineeringDecisions: [
        "Decoupled LLM inference behind SQS so upstream API latency remains fast and transient LLM failures retry safely without dropping batches.",
        "Verified ingestion, queue handling, and worker persistence behavior with 9 passing automated tests.",
      ],
    },
  },
];
