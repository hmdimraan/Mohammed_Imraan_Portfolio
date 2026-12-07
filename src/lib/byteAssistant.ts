import {
  BYTE_KNOWLEDGE_BASE,
  type KnowledgeRecord,
  type NavigationShortcut,
} from "@/data/byteKnowledgeBase";
import { EXPERIENCE_DATA } from "@/data/experience";
import { LEADERSHIP_DATA } from "@/data/leadership";
import { PROFILE_DATA } from "@/data/profile";
import { PROJECTS_DATA } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";

export interface AssistantContext {
  lastTopicId?: string | null;
  lastProjectId?: string | null;
  lastComponent?: string | null;
}

export interface ConversationTurnLite {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantReply {
  answer: string;
  highlights: string[];
  sourceTopicIds: string[];
  shortcuts: NavigationShortcut[];
  followUps: string[];
  isUnknown: boolean;
  nextContext: AssistantContext;
}

export const UNKNOWN_PORTFOLIO_MESSAGE =
  "I don't have verified information about that in Imraan's portfolio. You can contact him directly for clarification.";

const STOPWORDS = new Set([
  "the",
  "a",
  "an",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "he",
  "his",
  "him",
  "she",
  "they",
  "their",
  "it",
  "its",
  "this",
  "that",
  "of",
  "in",
  "on",
  "at",
  "to",
  "for",
  "with",
  "about",
  "from",
  "by",
  "as",
  "and",
  "or",
  "does",
  "did",
  "do",
  "can",
  "has",
  "have",
  "had",
  "what",
  "which",
  "who",
  "how",
  "tell",
  "me",
  "please",
  "know",
  "work",
  "used",
  "use",
  "many",
  "much",
]);

interface SpecificSkillEntry {
  aliases: string[];
  name: string;
  response: string;
  shortcuts: NavigationShortcut[];
}

const SKILL_LOOKUP: SpecificSkillEntry[] = [
  {
    aliases: ["react", "react.js", "reactjs"],
    name: "React.js",
    response:
      "Yes — React.js (alongside Next.js and Redux Toolkit) is part of his Frontend Development stack. He used React.js and Redux Toolkit end to end to build FoodFlow during his Web Stack Academy internship.",
    shortcuts: [
      { label: "Explore Technical Skills", sectionId: "skills" },
      { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
    ],
  },
  {
    aliases: ["next", "next.js", "nextjs"],
    name: "Next.js",
    response:
      "Yes — Next.js is listed in his Frontend Development stack and powers this portfolio application (built with Next.js App Router, React, TypeScript, and Tailwind CSS).",
    shortcuts: [
      { label: "Explore Technical Skills", sectionId: "skills" },
      { label: "View GitHub Repositories", sectionId: "github" },
    ],
  },
  {
    aliases: ["angular"],
    name: "Angular",
    response:
      "Yes — Angular (TypeScript) is in his Frontend Development stack and he holds a HackerRank Angular (Intermediate) certification. He built ShopSphere's storefront SPA in Angular.",
    shortcuts: [
      { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
      { label: "Explore Technical Skills", sectionId: "skills" },
    ],
  },
  {
    aliases: [".net", "dotnet", "asp.net", "asp.net core", "entity framework", "c#"],
    name: "ASP.NET Core / C# / .NET",
    response:
      "Yes — C#, ASP.NET Core, and Entity Framework Core are in his Programming Languages and Backend Development skills. He used them to build ShopSphere's REST APIs and SQL Server data layer (plus the C# DatabaseSync repository).",
    shortcuts: [
      { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
      { label: "Explore Technical Skills", sectionId: "skills" },
    ],
  },
  {
    aliases: ["node", "node.js", "nodejs", "express", "express.js"],
    name: "Node.js / Express.js",
    response:
      "Yes — Node.js and Express.js are core parts of his Backend Development stack (plus a HackerRank Node.js (Intermediate) certification), used in FoodFlow's 5-domain REST APIs and Feedback Intelligence AWS Lambda functions.",
    shortcuts: [
      { label: "Explore Technical Skills", sectionId: "skills" },
      { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
    ],
  },
  {
    aliases: ["python", "flask"],
    name: "Python / Flask",
    response:
      "Yes — Python and Flask are documented in his Languages and Backend Development skills (plus an InsiderOne Python certification), used to build ShopSphere's AI recommendation microservice.",
    shortcuts: [
      { label: "Explore Technical Skills", sectionId: "skills" },
      { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
    ],
  },
  {
    aliases: ["typescript", "javascript"],
    name: "TypeScript / JavaScript",
    response:
      "Yes — both JavaScript and TypeScript are in his Programming Languages stack (with a HackerRank JavaScript (Intermediate) credential), applied across Angular, Next.js, React, and Node.js builds.",
    shortcuts: [{ label: "Explore Technical Skills", sectionId: "skills" }],
  },
  {
    aliases: ["java", "c++", "cpp"],
    name: "C++ / Java",
    response:
      "Yes — both C++ and Java are in his Programming Languages stack. He uses C++ extensively for competitive programming (300+ LeetCode problems solved, 1656 contest rating).",
    shortcuts: [
      { label: "Explore Technical Skills", sectionId: "skills" },
      { label: "View Achievements", sectionId: "achievements" },
    ],
  },
  {
    aliases: ["sql", "sql server", "mariadb", "mongodb", "postgresql", "mysql", "dynamodb"],
    name: "Databases (SQL & NoSQL)",
    response:
      "Yes — his Databases stack includes SQL, Microsoft SQL Server, MariaDB, MongoDB, PostgreSQL, MySQL, and DynamoDB (used across ShopSphere, DatabaseSync, FoodFlow, and Feedback Intelligence, backed by HackerRank SQL (Advanced)).",
    shortcuts: [
      { label: "Explore Technical Skills", sectionId: "skills" },
      { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
    ],
  },
  {
    aliases: ["aws", "lambda", "sqs", "api gateway", "cloudwatch", "aws sam", "docker"],
    name: "AWS Serverless & Docker",
    response:
      "Yes — his Cloud & Development Tools include AWS Lambda, API Gateway, Amazon SQS, CloudWatch, AWS SAM, and Docker, demonstrated in his Feedback Intelligence serverless pipeline.",
    shortcuts: [
      { label: "Explore Feedback Intelligence", sectionId: "projects", projectId: "feedback-intelligence" },
      { label: "Explore Technical Skills", sectionId: "skills" },
    ],
  },
  {
    aliases: ["go", "golang"],
    name: "Go",
    response:
      "He holds a HackerRank Go (Intermediate) certification. His primary production portfolio builds are implemented in TypeScript, JavaScript, Python, C#, and C++.",
    shortcuts: [
      { label: "View Achievements", sectionId: "achievements" },
      { label: "Explore Technical Skills", sectionId: "skills" },
    ],
  },
  {
    aliases: ["rag", "llm", "ai", "tf-idf", "embeddings", "semantic search"],
    name: "AI / LLM & Recommendation Systems",
    response:
      "Yes — his AI / LLM & Recommendation Systems domain covers LLM Integration, Prompt Engineering, Function Calling, RAG, Embeddings, Semantic Search, Recommendation Systems, TF-IDF, and LLM Evaluation across FoodFlow, ShopSphere, and Feedback Intelligence.",
    shortcuts: [
      { label: "Explore Technical Skills", sectionId: "skills" },
      { label: "Explore Projects", sectionId: "projects" },
    ],
  },
];

const UNDOCUMENTED_TECH_TERMS = [
  "rust",
  "ruby",
  "rails",
  "php",
  "laravel",
  "swift",
  "kotlin",
  "flutter",
  "dart",
  "vue",
  "vuejs",
  "svelte",
  "kubernetes",
  "k8s",
  "terraform",
  "ansible",
  "azure",
  "gcp",
  "google cloud",
  "graphql",
  "kafka",
  "elasticsearch",
  "pytorch",
  "tensorflow",
  "keras",
  "solidity",
  "scala",
  "elixir",
];

const UNDOCUMENTED_PERSONAL_TERMS = [
  "salary",
  "compensation",
  "ctc",
  "package",
  "expected pay",
  "hourly rate",
  "birth",
  "dob",
  "age",
  "married",
  "religion",
  "nationality",
  "visa",
  "passport",
  "address",
  "home address",
  "phd",
  "masters",
  "mtech",
  "5 years",
  "10 years",
  "favorite movie",
  "weather",
  "stock",
];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/\.net/g, " dotnet ")
    .replace(/asp\.net/g, " aspnet ")
    .replace(/c\+\+/g, " cpp ")
    .replace(/c#/g, " csharp ")
    .replace(/[^\w\s%+.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(input: string): string[] {
  return normalizeText(input)
    .split(" ")
    .filter((token) => token.length > 0 && !STOPWORDS.has(token));
}

function expandQuery(normalized: string): string {
  let expanded = normalized;
  if (/\b12th\b|\bclass 12\b/.test(expanded)) expanded += " class xii";
  if (/\b10th\b|\bclass 10\b/.test(expanded)) expanded += " class x";
  if (/\bgpa\b|\bgrade\b|\bmarks\b/.test(expanded)) expanded += " cgpa education";
  if (/\bwsa\b/.test(expanded)) expanded += " web stack academy internship";
  if (/\bvotes\b|\bvote\b|\bpct\b|\bpercentage\b/.test(expanded)) expanded += " election leadership";
  if (/\bswe\b|\bfullstack\b/.test(expanded)) expanded += " full-stack software engineer";
  if (/\bcv\b/.test(expanded)) expanded += " resume contact";
  if (/\brepos\b|\brepo\b/.test(expanded)) expanded += " github repositories";
  return expanded;
}

function dedupeShortcuts(list: NavigationShortcut[]): NavigationShortcut[] {
  const seen = new Set<string>();
  const result: NavigationShortcut[] = [];
  for (const item of list) {
    const key = `${item.sectionId}|${item.projectId ?? ""}|${Boolean(item.openCaseStudy)}|${item.label}`;
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}

function buildUnknownReply(context: AssistantContext): AssistantReply {
  return {
    answer: UNKNOWN_PORTFOLIO_MESSAGE,
    highlights: [],
    sourceTopicIds: [],
    shortcuts: [{ label: "Contact Imraan", sectionId: "contact" }],
    followUps: ["Summarize his profile in 30 seconds", "Explore his projects"],
    isUnknown: true,
    nextContext: context,
  };
}

function matchSpecificSkillQuestion(normalized: string): AssistantReply | null {
  const asksAboutSkillPresence =
    /\b(does he|can he|is he|has he|know|knows|work with|worked with|familiar|experienced with|proficient)\b/.test(
      normalized,
    );

  // Reject clearly undocumented tools even in conversational phrasing
  for (const unknownTech of UNDOCUMENTED_TECH_TERMS) {
    const escaped = unknownTech.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`\\b${escaped}\\b`, "i").test(normalized)) {
      return buildUnknownReply({});
    }
  }

  if (!asksAboutSkillPresence) return null;

  for (const entry of SKILL_LOOKUP) {
    for (const alias of entry.aliases) {
      const normalizedAlias = normalizeText(alias);
      if (normalized.includes(normalizedAlias)) {
        return {
          answer: entry.response,
          highlights: [],
          sourceTopicIds: ["skills"],
          shortcuts: entry.shortcuts,
          followUps: ["What are his technical skills?", "Explore his projects"],
          isUnknown: false,
          nextContext: { lastTopicId: "skills" },
        };
      }
    }
  }

  return null;
}

function inferContextFromHistory(
  context: AssistantContext,
  history: ConversationTurnLite[] = [],
): AssistantContext {
  let lastProjectId = context.lastProjectId ?? null;
  let lastTopicId = context.lastTopicId ?? null;
  let lastComponent = context.lastComponent ?? null;

  const recentTurns = history.slice(-6).reverse();
  for (const turn of recentTurns) {
    const lower = turn.content.toLowerCase();
    if (!lastProjectId) {
      if (lower.includes("databasesync") || lower.includes("database sync") || lower.includes("mariadb")) {
        lastProjectId = "databasesync";
        lastTopicId = lastTopicId ?? "databasesync";
      } else if (lower.includes("foodflow") || lower.includes("food ordering")) {
        lastProjectId = "foodflow";
        lastTopicId = lastTopicId ?? "foodflow";
      } else if (lower.includes("shopsphere") || lower.includes("hybrid recommendation")) {
        lastProjectId = "shopsphere";
        lastTopicId = lastTopicId ?? "shopsphere";
      } else if (lower.includes("feedback intelligence") || lower.includes("sqs")) {
        lastProjectId = "feedback-intelligence";
        lastTopicId = lastTopicId ?? "feedback-intelligence";
      }
    }
    if (!lastComponent) {
      if (lower.includes("schemacomparer")) lastComponent = "SchemaComparer";
      else if (lower.includes("datasynchronizer")) lastComponent = "DataSynchronizer";
      else if (lower.includes("sqlserverservice")) lastComponent = "SqlServerService";
      else if (lower.includes("mariadbservice")) lastComponent = "MariaDbService";
      else if (lower.includes("hashstorage") || lower.includes("sha-256") || lower.includes("sha256")) {
        lastComponent = "SHA-256 Hashing";
      } else if (lower.includes("redux")) lastComponent = "Redux Toolkit";
      else if (lower.includes("flask")) lastComponent = "Flask AI Service";
    }
    if (!lastTopicId) {
      if (lower.includes("web stack academy") || lower.includes("internship")) lastTopicId = "experience";
      else if (lower.includes("general secretary") || lower.includes("student council")) lastTopicId = "leadership";
      else if (lower.includes("leetcode") || lower.includes("1656")) lastTopicId = "leetcode";
      else if (lower.includes("iiit") || lower.includes("cgpa")) lastTopicId = "education";
    }
  }

  return { lastProjectId, lastTopicId, lastComponent };
}

function handleSpecializedEngineeringQueries(
  trimmed: string,
  normalized: string,
  resolvedContext: AssistantContext,
): AssistantReply | null {
  const lower = trimmed.toLowerCase();

  // 1. Specific component / mechanism deep-dives (DatabaseSync & other systems)
  if (/\bschemacomparer\b|\bschema sync\b|\bschema comparison\b|\bschema diff/i.test(lower)) {
    const dbSync = PROJECTS_DATA.find((p) => p.id === "databasesync")!;
    return {
      answer:
        "In DatabaseSync, SchemaComparer handles automated DDL alignment from Microsoft SQL Server to MariaDB prior to row replication.",
      highlights: [
        dbSync.caseStudy.implementationHighlights[0],
        "Maps SQL Server types (int, bigint, bit, decimal, datetime2, nvarchar, uniqueidentifier) to MariaDB equivalents and configures primary keys (Id, *ID, MigrationId with AUTO_INCREMENT).",
        "Creates missing tables with InnoDB / utf8mb4, drops removed tables, and runs ALTER TABLE ADD/DROP COLUMN when columns drift.",
      ],
      sourceTopicIds: ["databasesync"],
      shortcuts: [
        { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
        { label: "Open DatabaseSync Case Study", sectionId: "projects", projectId: "databasesync", openCaseStudy: true },
      ],
      followUps: ["Why did he use SHA-256 in DatabaseSync?", "What alternatives were considered?"],
      isUnknown: false,
      nextContext: {
        lastTopicId: "databasesync",
        lastProjectId: "databasesync",
        lastComponent: "SchemaComparer",
      },
    };
  }

  if (
    /\bdatasynchronizer\b|\bhashstorage\b|\btablehashes\b|\bsha[\s-]?256\b|\bhash(?:ing|es)?\b/i.test(lower) &&
    (lower.includes("databasesync") ||
      lower.includes("hash") ||
      lower.includes("sha") ||
      resolvedContext.lastProjectId === "databasesync")
  ) {
    return {
      answer:
        "In DatabaseSync, DataSynchronizer and HashStorage generate deterministic pipe-delimited row SHA-256 digests saved in Hashes/TableHashes.json to track table content state across runs alongside full-refresh loading into MariaDB.",
      highlights: [
        "GenerateHash(DataTable) normalizes DBNull to \"NULL\" and DateTime values to \"yyyy-MM-dd HH:mm:ss\" before computing a SHA-256 hex digest with Convert.ToHexString.",
        "HashStorage persists table hashes via Newtonsoft.Json, while DataSynchronizer executes TRUNCATE TABLE + type-safe escaped INSERT batches and logs changed tables via Logger (Logs/SyncLogs.txt).",
        "Design choice: active full-refresh replacement guarantees MariaDB stays strictly consistent whenever schemas or source rows change, while SHA-256 tracking logs and audits table state.",
      ],
      sourceTopicIds: ["databasesync"],
      shortcuts: [
        { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
        { label: "Open DatabaseSync Case Study", sectionId: "projects", projectId: "databasesync", openCaseStudy: true },
      ],
      followUps: ["How does SchemaComparer work?", "What alternatives were considered?"],
      isUnknown: false,
      nextContext: {
        lastTopicId: "databasesync",
        lastProjectId: "databasesync",
        lastComponent: "DataSynchronizer",
      },
    };
  }

  if (/\bsqlserverservice\b|\bmariadbservice\b/i.test(lower)) {
    return {
      answer:
        "SqlServerService and MariaDbService isolate source and target database operations cleanly behind separate service classes in DatabaseSync (.NET 10 / C#).",
      highlights: [
        "SqlServerService connects via Microsoft.Data.SqlClient, discovers tables with the GetAllTables stored procedure, queries INFORMATION_SCHEMA.COLUMNS, and extracts DataTable snapshots.",
        "MariaDbService connects via MySql.Data to execute DDL table/column updates and TRUNCATE + escaped row insertions into MariaDB.",
      ],
      sourceTopicIds: ["databasesync"],
      shortcuts: [
        { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
        { label: "Open DatabaseSync Case Study", sectionId: "projects", projectId: "databasesync", openCaseStudy: true },
      ],
      followUps: ["Why did he use SHA-256 in DatabaseSync?", "Explain that in more detail"],
      isUnknown: false,
      nextContext: {
        lastTopicId: "databasesync",
        lastProjectId: "databasesync",
        lastComponent: "SqlServerService / MariaDbService",
      },
    };
  }

  // 2. "How does that component work?" contextual follow-up
  if (/\bthat component\b|\bcomponent work\b|\bthis component\b/i.test(lower)) {
    if (resolvedContext.lastComponent === "SchemaComparer") {
      return handleSpecializedEngineeringQueries("How does SchemaComparer work?", normalized, resolvedContext);
    }
    if (
      resolvedContext.lastComponent === "DataSynchronizer" ||
      resolvedContext.lastComponent === "SHA-256 Hashing"
    ) {
      return handleSpecializedEngineeringQueries(
        "How does DataSynchronizer SHA-256 work?",
        normalized,
        resolvedContext,
      );
    }
    if (resolvedContext.lastProjectId) {
      const proj = PROJECTS_DATA.find((p) => p.id === resolvedContext.lastProjectId);
      if (proj) {
        return {
          answer: `${proj.title} architecture components: ${proj.caseStudy.architectureSummary}`,
          highlights: proj.caseStudy.implementationHighlights.slice(0, 3),
          sourceTopicIds: [proj.id],
          shortcuts: [
            { label: `Open ${proj.title} Case Study`, sectionId: "projects", projectId: proj.id, openCaseStudy: true },
            { label: `Explore ${proj.title}`, sectionId: "projects", projectId: proj.id },
          ],
          followUps: ["What alternatives were considered?", "Explain that in more detail"],
          isUnknown: false,
          nextContext: { ...resolvedContext, lastTopicId: proj.id, lastProjectId: proj.id },
        };
      }
    }
  }

  // 3. Design decisions, trade-offs & "What alternatives were considered?"
  if (
    /\balternatives?\b|\btrade[-\s]?offs?\b|\bdesign decisions?\b|\bwhy did (he|imraan) choose\b/i.test(
      lower,
    )
  ) {
    const activeProject = resolvedContext.lastProjectId
      ? PROJECTS_DATA.find((p) => p.id === resolvedContext.lastProjectId)
      : null;

    if (activeProject) {
      return {
        answer: `Verified architectural decisions documented for ${activeProject.title}: ${activeProject.caseStudy.engineeringDecisions.join(" ")} Specific rejected external tools beyond these documented design choices are not detailed in the portfolio.`,
        highlights: [
          ...activeProject.caseStudy.engineeringDecisions,
          `Core stack chosen: ${activeProject.technologies.slice(0, 6).join(", ")}`,
        ],
        sourceTopicIds: [activeProject.id],
        shortcuts: [
          {
            label: `Open ${activeProject.title} Case Study`,
            sectionId: "projects",
            projectId: activeProject.id,
            openCaseStudy: true,
          },
          { label: `Explore ${activeProject.title}`, sectionId: "projects", projectId: activeProject.id },
        ],
        followUps: ["Explain that in more detail", "Explore his other projects"],
        isUnknown: false,
        nextContext: { ...resolvedContext, lastTopicId: activeProject.id, lastProjectId: activeProject.id },
      };
    }

    return {
      answer:
        "Across his four featured systems, Imraan documents concrete architectural trade-offs focused on decoupling, validation, and reliability. Specific rejected third-party alternatives outside these verified decisions are not listed in the portfolio.",
      highlights: PROJECTS_DATA.map((p) => `${p.title}: ${p.caseStudy.engineeringDecisions[0]}`),
      sourceTopicIds: ["projects-summary"],
      shortcuts: [
        { label: "Explore Projects", sectionId: "projects" },
        { label: "Open DatabaseSync Case Study", sectionId: "projects", projectId: "databasesync", openCaseStudy: true },
      ],
      followUps: ["Explain DatabaseSync", "Explain FoodFlow"],
      isUnknown: false,
      nextContext: { lastTopicId: "projects-summary" },
    };
  }

  // 4. Side-by-side comparison of two named projects (e.g. "Compare DatabaseSync and ShopSphere")
  const mentionedProjects = PROJECTS_DATA.filter(
    (p) =>
      lower.includes(p.id) ||
      lower.includes(p.title.toLowerCase()) ||
      (p.id === "databasesync" && lower.includes("database sync")) ||
      (p.id === "feedback-intelligence" && lower.includes("feedback")),
  );
  if (mentionedProjects.length >= 2 && /\b(compare|versus|vs\b|difference|contrast)\b/i.test(lower)) {
    const [p1, p2] = mentionedProjects;
    return {
      answer: `Comparison of ${p1.title} vs ${p2.title}:\n• ${p1.title} (${p1.subtitle}): ${p1.description}\n• ${p2.title} (${p2.subtitle}): ${p2.description}`,
      highlights: [
        `${p1.title} Stack: ${p1.technologies.join(", ")} | Demo: ${p1.liveDemoUrl ? "Deployed" : "GitHub source only"}`,
        `${p2.title} Stack: ${p2.technologies.join(", ")} | Demo: ${p2.liveDemoUrl ? "Deployed" : "GitHub source only"}`,
        `${p1.title} vs ${p2.title} Focus: ${p1.results[0]} vs ${p2.results[0]}`,
      ],
      sourceTopicIds: [p1.id, p2.id],
      shortcuts: [
        { label: `Explore ${p1.title}`, sectionId: "projects", projectId: p1.id },
        { label: `Explore ${p2.title}`, sectionId: "projects", projectId: p2.id },
      ],
      followUps: [`Open ${p1.title} Case Study`, `Open ${p2.title} Case Study`],
      isUnknown: false,
      nextContext: { lastTopicId: p1.id, lastProjectId: p1.id },
    };
  }

  // 5. Engineering challenges synthesis
  if (/\bengineering challenges?\b|\bchallenges? (he|imraan|have i) (solved|demonstrated|faced)\b/i.test(lower)) {
    return {
      answer:
        "Across four documented systems and his internship, Imraan tackled schema drift synchronization, polyglot service decoupling, structured LLM JSON reliability, and asynchronous serverless fault tolerance.",
      highlights: [
        "DatabaseSync: Cross-engine SQL Server -> MariaDB type/key translation, DDL diffing, and deterministic SHA-256 table hashing.",
        "FoodFlow & Feedback Intelligence: Schema-validated LLM JSON extraction evaluated on 560 reviews plus SQS + DLQ partial batch-failure recovery.",
        "ShopSphere: Blending 4 recommendation signals (TF-IDF, embeddings, user behaviour, co-occurrence) at 85%+ relevance across a polyglot Angular / ASP.NET Core / Flask stack.",
      ],
      sourceTopicIds: ["projects-summary", "foodflow", "shopsphere", "databasesync", "feedback-intelligence"],
      shortcuts: [
        { label: "Explore Projects", sectionId: "projects" },
        { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
      ],
      followUps: ["Compare DatabaseSync and ShopSphere", "What makes him suitable for an SDE role?"],
      isUnknown: false,
      nextContext: { lastTopicId: "projects-summary" },
    };
  }

  // 6. Best backend project synthesis
  if (/\bbest demonstrates backend\b|\bwhich.*project.*backend\b|\bbackend projects?\b/i.test(lower)) {
    return {
      answer:
        "Three featured projects directly demonstrate backend architecture depth, led by DatabaseSync (.NET 10 schema & SHA-256 data sync), ShopSphere (ASP.NET Core + EF Core + SQL Server APIs), and Feedback Intelligence (AWS Lambda + SQS + DynamoDB), alongside FoodFlow's 5-domain Express.js REST API.",
      highlights: [
        "DatabaseSync: Automated SQL Server <-> MariaDB schema alignment (SchemaComparer) and SHA-256 hash tracking + TRUNCATE/INSERT sync (DataSynchronizer).",
        "ShopSphere & FoodFlow: Production RESTful commerce APIs protected with JWT authentication, RBAC, and transactional workflows.",
        "Feedback Intelligence: Asynchronous AWS SAM pipeline decoupling ingestion from LLM worker execution via SQS and Dead-Letter Queues.",
      ],
      sourceTopicIds: ["databasesync", "shopsphere", "feedback-intelligence", "foodflow"],
      shortcuts: [
        { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
        { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
        { label: "Explore Feedback Intelligence", sectionId: "projects", projectId: "feedback-intelligence" },
      ],
      followUps: ["Explain DatabaseSync", "What backend technologies does he know?"],
      isUnknown: false,
      nextContext: { lastTopicId: "databasesync", lastProjectId: "databasesync" },
    };
  }

  // 7. AI & LLM experience synthesis
  if (
    (/\bai\b|\bllm\b/i.test(lower) && /\bexperience\b|\bwork\b|\bskills\b|\bprojects\b/i.test(lower)) &&
    !lower.includes("foodflow") &&
    !lower.includes("shopsphere") &&
    !lower.includes("feedback")
  ) {
    return {
      answer:
        "His applied AI & LLM experience spans structured LLM JSON pipelines, retrieval/recommendation microservices, async serverless AI processing, and verified evaluations across three projects plus InsiderOne AI credentials.",
      highlights: [
        "FoodFlow: Built 2 LLM workflows (tool use, context memory, schema-validated JSON for 5-attribute food metadata & review analysis), evaluated across 560 reviews / 8 restaurants.",
        "ShopSphere: Built Python/Flask hybrid recommender & semantic search (TF-IDF, embeddings, cosine similarity, 4 weighted signals) verified at 85%+ relevance across 30 test cases.",
        "Feedback Intelligence & Credentials: Async SQS -> Lambda LLM sentiment pipeline in DynamoDB, plus InsiderOne Prompt Design and LLM Evaluation credentials.",
      ],
      sourceTopicIds: ["foodflow", "shopsphere", "feedback-intelligence", "skills", "certifications"],
      shortcuts: [
        { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
        { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
        { label: "Explore Technical Skills", sectionId: "skills" },
      ],
      followUps: ["Explain FoodFlow", "How does ShopSphere work?"],
      isUnknown: false,
      nextContext: { lastTopicId: "skills" },
    };
  }

  // 8. "Concise introduction for an interviewer" / "Explore first"
  if (/\binterviewer\b|\bexplore first\b|\brecruiter explore\b/i.test(lower)) {
    return {
      answer: `${PROFILE_DATA.name} is a B.Tech CSE undergraduate at IIIT Tiruchirappalli (2023–2027, CGPA 7.6 / 10) who has shipped full-stack web apps (React/Angular/Next.js, Node.js, ASP.NET Core), cross-database tooling (.NET 10 DatabaseSync), and AWS serverless AI pipelines, backed by a Web Stack Academy internship and 300+ LeetCode problems (1656 rating).`,
      highlights: [
        "Start with Recruiter Mode for the 30-Second Candidate Brief or local JD Evidence Matcher.",
        "Review Featured Projects (#1 FoodFlow, #2 ShopSphere, #3 DatabaseSync, #4 Feedback Intelligence) and interactive architecture Case Studies.",
        "Verify internship execution at Web Stack Academy (June 2026 – July 2026) and General Secretary election (>72% of student vote, 750+ students).",
      ],
      sourceTopicIds: ["overview", "experience", "projects-summary", "recruiter-mode"],
      shortcuts: [
        { label: "Explore Projects", sectionId: "projects" },
        { label: "Explore Experience", sectionId: "experience" },
        { label: "Contact Imraan", sectionId: "contact" },
      ],
      followUps: ["Explain DatabaseSync", "What makes him suitable for an SDE role?"],
      isUnknown: false,
      nextContext: { lastTopicId: "overview" },
    };
  }

  // 9. Explicit "Explain that in more detail" / "elaborate" follow-up
  if (
    /\bexplain (that|this|it) in more detail\b|\bin more detail\b|\bdeep dive\b|\bfull details\b/i.test(
      lower,
    )
  ) {
    if (resolvedContext.lastProjectId) {
      const project = PROJECTS_DATA.find((p) => p.id === resolvedContext.lastProjectId);
      if (project) {
        return {
          answer: `${project.title} (${project.subtitle}) — ${project.caseStudy.architectureSummary} Availability: GitHub source${project.liveDemoUrl ? " + Live Demo" : " (no live demo deployed)"}.`,
          highlights: [
            ...project.caseStudy.implementationHighlights.slice(0, 2),
            ...project.caseStudy.engineeringDecisions.slice(0, 1),
          ],
          sourceTopicIds: [project.id],
          shortcuts: [
            { label: `Open ${project.title} Case Study`, sectionId: "projects", projectId: project.id, openCaseStudy: true },
            { label: `Explore ${project.title}`, sectionId: "projects", projectId: project.id },
          ],
          followUps: ["What alternatives were considered?", "What technologies were used in it?"],
          isUnknown: false,
          nextContext: { ...resolvedContext, lastTopicId: project.id, lastProjectId: project.id },
        };
      }
    }
    if (resolvedContext.lastTopicId === "experience") {
      const exp = EXPERIENCE_DATA[0];
      return {
        answer: `During his ${exp.role} internship at ${exp.company} (${exp.period}), Imraan owned end-to-end delivery of ${exp.projectTitle} across 5 REST API domains, JWT/RBAC security, asynchronous integrations, and LLM evaluation on 560 reviews across 8 restaurants.`,
        highlights: exp.bullets,
        sourceTopicIds: ["experience"],
        shortcuts: [
          { label: "Explore Experience", sectionId: "experience" },
          { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
        ],
        followUps: ["Explain FoodFlow", "What alternatives were considered?"],
        isUnknown: false,
        nextContext: { ...resolvedContext, lastTopicId: "experience", lastProjectId: "foodflow" },
      };
    }
  }

  return null;
}
function handleFollowUpQuestion(
  normalized: string,
  context: AssistantContext,
): AssistantReply | null {
  const isTechFollowUp = /\b(tech|technologies|stack|tools|built with)\b/.test(normalized);
  const isProblemFollowUp = /\b(problem|problems|solve|solved|outcome|outcomes|result|results|impact|achieve)\b/.test(
    normalized,
  );
  const isArchFollowUp = /\b(architecture|how does it work|how it works|design|flow|pipeline|explain more|tell me more|more details|elaborate)\b/.test(
    normalized,
  );
  const isCaseStudyFollowUp = /\b(case study|diagram|modal)\b/.test(normalized);

  const hasExplicitProject =
    normalized.includes("foodflow") ||
    normalized.includes("shopsphere") ||
    normalized.includes("databasesync") ||
    normalized.includes("database sync") ||
    normalized.includes("feedback");
  const isPluralOrOtherProject = /\b(projects|other project|all projects|portfolio)\b/.test(
    normalized,
  );
  const isVagueProjectPronoun =
    !isPluralOrOtherProject &&
    (/\b(it|its|that project|this project|the project|they|them|that|more|there)\b/.test(normalized) ||
      (isTechFollowUp && !normalized.includes("skill") && !normalized.includes("backend")) ||
      isProblemFollowUp ||
      isArchFollowUp ||
      isCaseStudyFollowUp);

  if (!hasExplicitProject && isVagueProjectPronoun && context.lastProjectId) {
    const project = PROJECTS_DATA.find((p) => p.id === context.lastProjectId);
    if (project) {
      if (isTechFollowUp) {
        return {
          answer: `${project.title} was built using ${project.technologies.join(", ")}.`,
          highlights: project.contributions,
          sourceTopicIds: [project.id],
          shortcuts: [
            { label: `Explore ${project.title}`, sectionId: "projects", projectId: project.id },
            {
              label: `Open ${project.title} Case Study`,
              sectionId: "projects",
              projectId: project.id,
              openCaseStudy: true,
            },
          ],
          followUps: ["What problems did it solve?", "Explore his other projects"],
          isUnknown: false,
          nextContext: { lastTopicId: project.id, lastProjectId: project.id },
        };
      }
      if (isProblemFollowUp) {
        return {
          answer: `${project.title}: ${project.description}`,
          highlights: project.results,
          sourceTopicIds: [project.id],
          shortcuts: [
            { label: `Explore ${project.title}`, sectionId: "projects", projectId: project.id },
            {
              label: `Open ${project.title} Case Study`,
              sectionId: "projects",
              projectId: project.id,
              openCaseStudy: true,
            },
          ],
          followUps: ["What technologies were used?", "How does his other project work?"],
          isUnknown: false,
          nextContext: { lastTopicId: project.id, lastProjectId: project.id },
        };
      }
      if (isArchFollowUp || isCaseStudyFollowUp) {
        return {
          answer: `${project.title} architecture: ${project.caseStudy.architectureSummary}`,
          highlights: project.caseStudy.implementationHighlights.slice(0, 3),
          sourceTopicIds: [project.id],
          shortcuts: [
            {
              label: `Open ${project.title} Case Study`,
              sectionId: "projects",
              projectId: project.id,
              openCaseStudy: true,
            },
            { label: `Explore ${project.title}`, sectionId: "projects", projectId: project.id },
          ],
          followUps: ["What were its results?", "What are his technical skills?"],
          isUnknown: false,
          nextContext: { lastTopicId: project.id, lastProjectId: project.id },
        };
      }
    }
  }

  // Follow-up when last topic was experience or leadership
  if (context.lastTopicId === "experience" && /\b(more|responsibilities|did he do|there|build)\b/.test(normalized)) {
    const exp = EXPERIENCE_DATA[0];
    return {
      answer: `During his ${exp.role} internship at ${exp.company} (${exp.period}), he delivered ${exp.projectTitle} end to end.`,
      highlights: exp.bullets,
      sourceTopicIds: ["experience"],
      shortcuts: [
        { label: "Explore Experience", sectionId: "experience" },
        { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
      ],
      followUps: ["Explain FoodFlow", "What are his technical skills?"],
      isUnknown: false,
      nextContext: { lastTopicId: "experience", lastProjectId: "foodflow" },
    };
  }

  if (
    context.lastTopicId === "leadership" &&
    /\b(more|events|organize|votes|students|represent)\b/.test(normalized)
  ) {
    return {
      answer: `As ${LEADERSHIP_DATA.role} (${LEADERSHIP_DATA.period}), he was elected with over 72% of the student vote, represents 750+ students, and organized events engaging 600+ participants including ${LEADERSHIP_DATA.events.join(", ")}.`,
      highlights: LEADERSHIP_DATA.highlights,
      sourceTopicIds: ["leadership"],
      shortcuts: [{ label: "View Leadership", sectionId: "leadership" }],
      followUps: ["What are his achievements?", "View his education"],
      isUnknown: false,
      nextContext: { lastTopicId: "leadership" },
    };
  }

  return null;
}

function tailorRecordReply(
  record: KnowledgeRecord,
  normalized: string,
  context: AssistantContext,
): AssistantReply {
  // Experience nuance
  if (record.id === "experience") {
    if (/\bhow much\b|\byears\b|\bduration\b/.test(normalized)) {
      const exp = EXPERIENCE_DATA[0];
      return {
        answer: `His documented industry experience is a 2-month ${exp.role} internship at ${exp.company} (${exp.period}), building ${exp.projectTitle}, alongside four featured full-stack, cross-database, and serverless engineering projects.`,
        highlights: exp.bullets.slice(0, 2),
        sourceTopicIds: ["experience"],
        shortcuts: record.navigationShortcuts,
        followUps: record.followUps,
        isUnknown: false,
        nextContext: { lastTopicId: "experience", lastProjectId: "foodflow" },
      };
    }
    return {
      answer: record.answer,
      highlights: record.highlights,
      sourceTopicIds: ["experience"],
      shortcuts: record.navigationShortcuts,
      followUps: record.followUps,
      isUnknown: false,
      nextContext: { lastTopicId: "experience", lastProjectId: "foodflow" },
    };
  }

  // Leadership nuance (votes / student count / events / role)
  if (record.id === "leadership") {
    if (/\bvote\b|\bvotes\b|\bpercentage\b|\bmargin\b/.test(normalized)) {
      return {
        answer: `In the Student Council election at ${LEADERSHIP_DATA.organization}, he was elected ${LEADERSHIP_DATA.role} with over 72% of the student vote and represents 750+ students.`,
        highlights: LEADERSHIP_DATA.highlights,
        sourceTopicIds: ["leadership"],
        shortcuts: record.navigationShortcuts,
        followUps: record.followUps,
        isUnknown: false,
        nextContext: { lastTopicId: "leadership" },
      };
    }
    if (/\bevent\b|\bevents\b|\borganize\b|\borganized\b/.test(normalized)) {
      return {
        answer: `As ${LEADERSHIP_DATA.role}, he organized major cultural, technical, and sports events including ${LEADERSHIP_DATA.events.slice(0, 3).join(", ")}, led initiatives engaging 600+ students, and secured approval for month-long Ganesh Chaturthi celebrations.`,
        highlights: LEADERSHIP_DATA.events.map((e) => `Campus initiative: ${e}`),
        sourceTopicIds: ["leadership"],
        shortcuts: record.navigationShortcuts,
        followUps: record.followUps,
        isUnknown: false,
        nextContext: { lastTopicId: "leadership" },
      };
    }
  }

  // Skills domain nuance
  if (record.id === "skills") {
    if (/\bprogramming language\b|\blanguages\b/.test(normalized)) {
      const langs = SKILL_GROUPS.find((g) => g.category === "Programming Languages")!;
      return {
        answer: `His documented programming languages are ${langs.items.join(", ")} (plus a HackerRank Go (Intermediate) certification).`,
        highlights: [`Applied across C++ DSA/LeetCode, TypeScript/JavaScript MERN & Angular apps, C#/.NET Core APIs, and Python/Flask AI services`],
        sourceTopicIds: ["skills"],
        shortcuts: record.navigationShortcuts,
        followUps: ["What backend technologies does he know?", "Explore his projects"],
        isUnknown: false,
        nextContext: { lastTopicId: "skills" },
      };
    }
    if (/\bbackend\b/.test(normalized)) {
      const backend = SKILL_GROUPS.find((g) => g.category === "Backend Development")!;
      const dbs = SKILL_GROUPS.find((g) => g.category === "Databases")!;
      return {
        answer: `His backend stack covers ${backend.items.join(", ")}, paired with databases including ${dbs.items.join(", ")} and AWS serverless services (Lambda, API Gateway, SQS, CloudWatch).`,
        highlights: [
          "Node.js + Express.js + MongoDB (FoodFlow 5-domain API)",
          "ASP.NET Core + EF Core + SQL Server (ShopSphere) & .NET 10 C# (DatabaseSync)",
          "AWS Lambda + SQS + DynamoDB + Python/Flask AI microservices",
        ],
        sourceTopicIds: ["skills"],
        shortcuts: [
          { label: "Explore Technical Skills", sectionId: "skills" },
          { label: "Explore Feedback Intelligence", sectionId: "projects", projectId: "feedback-intelligence" },
        ],
        followUps: ["What programming languages does he use?", "Explore ShopSphere"],
        isUnknown: false,
        nextContext: { lastTopicId: "skills" },
      };
    }
    if (/\bfrontend\b/.test(normalized)) {
      const fe = SKILL_GROUPS.find((g) => g.category === "Frontend Development")!;
      return {
        answer: `His Frontend Development stack includes ${fe.items.join(", ")}.`,
        highlights: [
          "Used React.js & Redux Toolkit in FoodFlow, Angular in ShopSphere (90+ Lighthouse Performance), and Next.js in this portfolio.",
        ],
        sourceTopicIds: ["skills"],
        shortcuts: record.navigationShortcuts,
        followUps: ["What backend technologies does he know?", "Explore his projects"],
        isUnknown: false,
        nextContext: { lastTopicId: "skills" },
      };
    }
  }

  // Specific project tracking in context
  const projectId =
    record.id === "foodflow" ||
    record.id === "shopsphere" ||
    record.id === "databasesync" ||
    record.id === "feedback-intelligence"
      ? record.id
      : context.lastProjectId ?? null;

  return {
    answer: record.answer,
    highlights: record.highlights,
    sourceTopicIds: [record.id],
    shortcuts: record.navigationShortcuts,
    followUps: record.followUps,
    isUnknown: false,
    nextContext: { lastTopicId: record.id, lastProjectId: projectId },
  };
}

function scoreRecord(record: KnowledgeRecord, expanded: string, tokens: string[]): number {
  let score = 0;

  for (const alias of record.aliases) {
    if (expanded.includes(normalizeText(alias))) {
      score += 12;
    }
  }

  for (const kw of record.keywords) {
    const normKw = normalizeText(kw);
    if (!normKw) continue;
    if (normKw.includes(" ")) {
      if (expanded.includes(normKw)) score += 6;
    } else if (tokens.includes(normKw)) {
      score += 4;
    } else if (normKw.length >= 4 && expanded.includes(normKw)) {
      score += 2;
    }
  }

  // Strong boost for exact named entities
  if (record.id === "foodflow" && expanded.includes("foodflow")) score += 16;
  if (record.id === "shopsphere" && expanded.includes("shopsphere")) score += 16;
  if (
    record.id === "databasesync" &&
    (expanded.includes("databasesync") ||
      expanded.includes("database sync") ||
      expanded.includes("mariadb"))
  ) {
    score += 16;
  }
  if (
    record.id === "recruiter-mode" &&
    (expanded.includes("recruiter mode") ||
      expanded.includes("job description") ||
      expanded.includes("jd matcher"))
  ) {
    score += 16;
  }
  if (
    record.id === "feedback-intelligence" &&
    (expanded.includes("feedback intelligence") ||
      (expanded.includes("feedback") && expanded.includes("serverless")))
  ) {
    score += 16;
  }
  if (record.id === "leetcode" && expanded.includes("leetcode")) score += 14;
  if (record.id === "certifications" && /certif|credential|hackerrank|insiderone/.test(expanded)) {
    score += 14;
  }
  if (record.id === "schooling" && /\b(school|marks|xii|12th|class x|10th|velammal)\b/.test(expanded)) {
    score += 15;
  }
  if (record.id === "education" && /\b(college|iiit|cgpa|btech|degree|education)\b/.test(expanded)) {
    score += 12;
  }
  if (
    record.id === "leadership" &&
    /\b(council|secretary|vote|votes|72|750|leader|leadership|events)\b/.test(expanded)
  ) {
    score += 14;
  }

  return score;
}

/**
 * Retrieves grounded, natural answers from BYTE_KNOWLEDGE_BASE with follow-up context,
 * multi-topic composition, strict unknown refusal, and rich contextual navigation shortcuts.
 */
export function answerRecruiterQuestion(
  rawQuery: string,
  context: AssistantContext = {},
  history: ConversationTurnLite[] = [],
): AssistantReply {
  const trimmed = rawQuery.trim();
  const normalized = normalizeText(trimmed);
  const expanded = expandQuery(normalized);
  const tokens = tokenize(expanded);
  const resolvedContext = inferContextFromHistory(context, history);

  if (!trimmed || tokens.length === 0) {
    return {
      answer:
        "Feel free to ask about Imraan's internship, FoodFlow, ShopSphere, DatabaseSync, Feedback Intelligence, technical stack, IIIT Tiruchirappalli CGPA, Student Council leadership, or LeetCode achievements.",
      highlights: [],
      sourceTopicIds: [],
      shortcuts: [
        { label: "Explore Experience", sectionId: "experience" },
        { label: "Explore Projects", sectionId: "projects" },
      ],
      followUps: ["Summarize his experience", "Explore his projects"],
      isUnknown: false,
      nextContext: resolvedContext,
    };
  }

  // Conversational greeting
  if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)[!.,\s]*$/i.test(trimmed)) {
    return {
      answer: `Hello! Ask me anything from ${PROFILE_DATA.shortName}'s verified portfolio and resume — such as his Web Stack Academy internship, FoodFlow, ShopSphere, DatabaseSync, Feedback Intelligence, technical stack, or Student Council impact.`,
      highlights: [],
      sourceTopicIds: ["overview"],
      shortcuts: [
        { label: "View About Me", sectionId: "about" },
        { label: "Explore Projects", sectionId: "projects" },
      ],
      followUps: ["Summarize his experience", "What are his technical skills?"],
      isUnknown: false,
      nextContext: { lastTopicId: "overview" },
    };
  }

  // Block unknown personal / non-portfolio subjects cleanly (using whole-word matching)
  for (const unknownTerm of UNDOCUMENTED_PERSONAL_TERMS) {
    const escaped = unknownTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`\\b${escaped}\\b`, "i").test(normalized)) {
      return buildUnknownReply(resolvedContext);
    }
  }

  // Specific skill lookup (positive OR documented negative for unverified tech)
  const skillReply = matchSpecificSkillQuestion(expanded);
  if (skillReply) return skillReply;

  // Component, design-decision, comparison & multi-turn deep retrieval handlers
  const specializedReply = handleSpecializedEngineeringQueries(trimmed, expanded, resolvedContext);
  if (specializedReply) return specializedReply;

  // Contextual follow-up resolution
  const followUpReply = handleFollowUpQuestion(expanded, resolvedContext);
  if (followUpReply) return followUpReply;

  // Score all records
  const scored = BYTE_KNOWLEDGE_BASE.map((record) => ({
    record,
    score: scoreRecord(record, expanded, tokens),
  }))
    .filter((entry) => entry.score >= 4)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return buildUnknownReply(resolvedContext);
  }

  // Multi-topic query synthesis when two distinct categories both score meaningfully
  const primary = scored[0];
  const secondary = scored.find(
    (entry) =>
      entry.record.id !== primary.record.id &&
      (entry.record.category !== primary.record.category || /\bcompare\b/i.test(trimmed)) &&
      entry.score >= 8 &&
      entry.score >= primary.score * 0.45,
  );

  // Special common multi-topic pair: "achievements" query combining LeetCode + Certifications
  const isGeneralAchievements =
    /\bachievements?\b/.test(expanded) && !expanded.includes("leetcode") && !expanded.includes("certif");
  if (isGeneralAchievements) {
    const lc = BYTE_KNOWLEDGE_BASE.find((r) => r.id === "leetcode")!;
    const certs = BYTE_KNOWLEDGE_BASE.find((r) => r.id === "certifications")!;
    return {
      answer: `${lc.answer} ${certs.answer}`,
      highlights: [...lc.highlights, ...certs.highlights],
      sourceTopicIds: ["leetcode", "certifications"],
      shortcuts: [{ label: "View Achievements", sectionId: "achievements" }],
      followUps: ["What certifications does he have?", "What are his technical skills?"],
      isUnknown: false,
      nextContext: { lastTopicId: "leetcode" },
    };
  }

  if (secondary && /\band\b|\bplus\b|\balso\b|\bboth\b|\bcompare\b|,/i.test(trimmed)) {
    const r1 = tailorRecordReply(primary.record, expanded, resolvedContext);
    const r2 = tailorRecordReply(secondary.record, expanded, resolvedContext);
    return {
      answer: `${r1.answer}\n\n${r2.answer}`,
      highlights: [...r1.highlights.slice(0, 2), ...r2.highlights.slice(0, 2)],
      sourceTopicIds: [primary.record.id, secondary.record.id],
      shortcuts: dedupeShortcuts([...r1.shortcuts.slice(0, 2), ...r2.shortcuts.slice(0, 2)]),
      followUps: r1.followUps,
      isUnknown: false,
      nextContext: {
        lastTopicId: primary.record.id,
        lastProjectId: r1.nextContext.lastProjectId ?? r2.nextContext.lastProjectId,
      },
    };
  }

  return tailorRecordReply(primary.record, expanded, resolvedContext);
}
