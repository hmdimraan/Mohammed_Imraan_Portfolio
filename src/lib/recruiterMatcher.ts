import { ACHIEVEMENTS_DATA } from "@/data/achievements";
import { EDUCATION_DATA } from "@/data/education";
import { EXPERIENCE_DATA } from "@/data/experience";
import { LEADERSHIP_DATA } from "@/data/leadership";
import { PROJECTS_DATA } from "@/data/projects";
import { type NavigationShortcut } from "@/data/byteKnowledgeBase";

export type TargetRole =
  | "Full-Stack Developer"
  | "Backend Developer"
  | "Frontend Developer"
  | "Software Engineer"
  | "AI / LLM Engineer";

export const TARGET_ROLES: TargetRole[] = [
  "Full-Stack Developer",
  "Backend Developer",
  "Frontend Developer",
  "Software Engineer",
  "AI / LLM Engineer",
];

export interface EvidenceLink {
  label: string;
  shortcut: NavigationShortcut;
}

export interface MatchedSkillItem {
  skill: string;
  category: string;
  evidenceSummary: string;
  shortcut: NavigationShortcut;
}

export interface RelevantProjectMatch {
  id: string;
  title: string;
  subtitle: string;
  matchedTerms: string[];
  evidenceSummary: string;
  links: EvidenceLink[];
}

export interface RelevantExperienceMatch {
  role: string;
  company: string;
  period: string;
  matchedTerms: string[];
  evidenceBullets: string[];
  shortcut: NavigationShortcut;
}

export interface UnmatchedRequirement {
  term: string;
  status: "Not evidenced in this portfolio.";
}

export interface SupportingEvidenceItem {
  title: string;
  detail: string;
  shortcut: NavigationShortcut;
}

export interface PortfolioMatchAnalysis {
  targetRole: TargetRole;
  matchedSkills: MatchedSkillItem[];
  relevantProjects: RelevantProjectMatch[];
  relevantExperience: RelevantExperienceMatch | null;
  supportingEvidence: SupportingEvidenceItem[];
  unmatchedRequirements: UnmatchedRequirement[];
  detectedTermCount: number;
  evidencedTermCount: number;
  methodologyNote: string;
  isTooShort: boolean;
}

interface VerifiedSkillRule {
  canonical: string;
  category: string;
  patterns: string[];
  evidenceSummary: string;
  shortcut: NavigationShortcut;
}

interface UnverifiedRequirementRule {
  label: string;
  patterns: string[];
}

const VERIFIED_SKILL_RULES: VerifiedSkillRule[] = [
  {
    canonical: "React.js",
    category: "Frontend",
    patterns: ["react", "react.js", "reactjs"],
    evidenceSummary:
      "Built FoodFlow frontend end to end with React.js and holds HackerRank Frontend Developer (React).",
    shortcut: { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
  },
  {
    canonical: "Next.js",
    category: "Frontend",
    patterns: ["next.js", "nextjs", "next js"],
    evidenceSummary:
      "Listed in Frontend skills and used to build this Next.js + TypeScript portfolio application.",
    shortcut: { label: "View GitHub", sectionId: "github" },
  },
  {
    canonical: "Angular",
    category: "Frontend",
    patterns: ["angular"],
    evidenceSummary:
      "Built ShopSphere storefront SPA in Angular and holds HackerRank Angular (Intermediate).",
    shortcut: { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
  },
  {
    canonical: "Redux Toolkit",
    category: "Frontend",
    patterns: ["redux", "redux toolkit"],
    evidenceSummary:
      "Centralized menu, cart, coupon, and order state in FoodFlow using Redux Toolkit.",
    shortcut: { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
  },
  {
    canonical: "HTML5 & CSS3",
    category: "Frontend",
    patterns: ["html", "html5", "css", "css3", "responsive ui", "responsive design"],
    evidenceSummary:
      "HTML5 and CSS3 documented in Frontend skills and applied across FoodFlow, ShopSphere, and responsive UI builds.",
    shortcut: { label: "Explore Skills", sectionId: "skills" },
  },
  {
    canonical: "TypeScript",
    category: "Languages",
    patterns: ["typescript", "ts"],
    evidenceSummary:
      "Applied in ShopSphere's Angular frontend and Next.js portfolio engineering.",
    shortcut: { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
  },
  {
    canonical: "JavaScript",
    category: "Languages",
    patterns: ["javascript", "js", "es6"],
    evidenceSummary:
      "Core language for FoodFlow (React/Node.js) and Feedback Intelligence (AWS Lambda); HackerRank JavaScript (Intermediate).",
    shortcut: { label: "Explore Skills", sectionId: "skills" },
  },
  {
    canonical: "Node.js & Express.js",
    category: "Backend",
    patterns: ["node.js", "nodejs", "node", "express", "express.js", "expressjs"],
    evidenceSummary:
      "Built 5-domain REST APIs in FoodFlow and Lambda workers in Feedback Intelligence; HackerRank Node.js (Intermediate).",
    shortcut: { label: "Explore Experience", sectionId: "experience" },
  },
  {
    canonical: "ASP.NET Core & Entity Framework Core",
    category: "Backend",
    patterns: ["asp.net", "asp.net core", ".net", "dotnet", "entity framework", "ef core"],
    evidenceSummary:
      "Built ShopSphere transactional commerce REST APIs in ASP.NET Core / EF Core and DatabaseSync on .NET 10.",
    shortcut: { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
  },
  {
    canonical: "C#",
    category: "Languages",
    patterns: ["c#", "csharp"],
    evidenceSummary:
      "Used in ShopSphere ASP.NET Core APIs and DatabaseSync SQL Server-to-MariaDB synchronization engine.",
    shortcut: { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
  },
  {
    canonical: "Python & Flask",
    category: "Languages & Backend",
    patterns: ["python", "flask"],
    evidenceSummary:
      "Built ShopSphere Python/Flask AI recommendation service; holds InsiderOne Python credential.",
    shortcut: { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
  },
  {
    canonical: "Java",
    category: "Languages",
    patterns: ["java"],
    evidenceSummary: "Documented in Programming Languages.",
    shortcut: { label: "Explore Skills", sectionId: "skills" },
  },
  {
    canonical: "C++",
    category: "Languages",
    patterns: ["c++", "cpp"],
    evidenceSummary:
      "Primary language for competitive programming: 300+ LeetCode problems solved and 1656 contest rating.",
    shortcut: { label: "View Achievements", sectionId: "achievements" },
  },
  {
    canonical: "REST APIs",
    category: "Backend",
    patterns: ["rest", "rest api", "restful", "api development", "apis", "backend api"],
    evidenceSummary:
      "Delivered 5-domain REST APIs in FoodFlow and commerce/AI endpoints in ShopSphere; HackerRank REST API (Intermediate).",
    shortcut: { label: "Explore Experience", sectionId: "experience" },
  },
  {
    canonical: "JWT & RBAC Authentication",
    category: "Security",
    patterns: ["jwt", "rbac", "authentication", "authorization", "role-based", "auth"],
    evidenceSummary:
      "Implemented JWT-protected routes and role-based access control (RBAC) across both FoodFlow and ShopSphere.",
    shortcut: { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
  },
  {
    canonical: "SQL & Relational Databases",
    category: "Databases",
    patterns: ["sql", "rdbms", "relational database", "relational databases", "schema design"],
    evidenceSummary:
      "Used SQL across ShopSphere (SQL Server) and DatabaseSync (SQL Server <-> MariaDB); HackerRank SQL (Advanced).",
    shortcut: { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
  },
  {
    canonical: "Microsoft SQL Server",
    category: "Databases",
    patterns: ["sql server", "mssql", "t-sql"],
    evidenceSummary:
      "Backed ShopSphere commerce APIs with SQL Server and read SQL Server schemas/tables in DatabaseSync.",
    shortcut: { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
  },
  {
    canonical: "MariaDB",
    category: "Databases",
    patterns: ["mariadb"],
    evidenceSummary:
      "Synchronized schemas, mapped types, and replicated table data into MariaDB in DatabaseSync.",
    shortcut: { label: "Explore DatabaseSync", sectionId: "projects", projectId: "databasesync" },
  },
  {
    canonical: "MongoDB",
    category: "Databases",
    patterns: ["mongodb", "mongoose", "nosql"],
    evidenceSummary:
      "Built FoodFlow data models and persistence across 5 commerce domains in MongoDB.",
    shortcut: { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
  },
  {
    canonical: "PostgreSQL & MySQL",
    category: "Databases",
    patterns: ["postgresql", "postgres", "mysql"],
    evidenceSummary: "Documented in Databases alongside SQL Server, MariaDB, MongoDB, and DynamoDB.",
    shortcut: { label: "Explore Skills", sectionId: "skills" },
  },
  {
    canonical: "DynamoDB",
    category: "Databases",
    patterns: ["dynamodb"],
    evidenceSummary:
      "Stored structured LLM sentiment insights in DynamoDB for the Feedback Intelligence serverless pipeline.",
    shortcut: {
      label: "Explore Feedback Intelligence",
      sectionId: "projects",
      projectId: "feedback-intelligence",
    },
  },
  {
    canonical: "AWS Serverless (Lambda, API Gateway, SQS, SAM, CloudWatch)",
    category: "Cloud & Serverless",
    patterns: [
      "aws",
      "lambda",
      "aws lambda",
      "api gateway",
      "sqs",
      "cloudwatch",
      "aws sam",
      "serverless",
      "dlq",
      "dead-letter",
    ],
    evidenceSummary:
      "Built Feedback Intelligence with API Gateway, Node.js Lambdas, SQS, DLQ, DynamoDB, CloudWatch, and AWS SAM.",
    shortcut: {
      label: "Explore Feedback Intelligence",
      sectionId: "projects",
      projectId: "feedback-intelligence",
    },
  },
  {
    canonical: "Docker",
    category: "Tools",
    patterns: ["docker", "containerization", "containers"],
    evidenceSummary: "Documented in Cloud & Development Tools.",
    shortcut: { label: "Explore Skills", sectionId: "skills" },
  },
  {
    canonical: "Git & GitHub",
    category: "Tools",
    patterns: ["git", "github", "version control"],
    evidenceSummary: "Maintains public engineering repositories on GitHub (@hmdimraan).",
    shortcut: { label: "View GitHub", sectionId: "github" },
  },
  {
    canonical: "LLM Integration, Prompt Engineering & Tool Use",
    category: "AI / LLM",
    patterns: [
      "llm",
      "llms",
      "large language model",
      "large language models",
      "generative ai",
      "genai",
      "prompt engineering",
      "function calling",
      "tool calling",
      "tool use",
      "structured output",
      "structured json",
      "ai integration",
    ],
    evidenceSummary:
      "Built 2 schema-validated LLM workflows in FoodFlow, async LLM sentiment analysis in Feedback Intelligence, plus InsiderOne Prompt Design & LLM Evaluation.",
    shortcut: { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
  },
  {
    canonical: "RAG, Embeddings & Recommendation Systems",
    category: "AI / Retrieval",
    patterns: [
      "rag",
      "retrieval",
      "embeddings",
      "semantic search",
      "vector search",
      "recommendation",
      "recommendations",
      "recommender",
      "tf-idf",
      "cosine similarity",
    ],
    evidenceSummary:
      "Built ShopSphere 4-signal hybrid recommendation and semantic search microservice (85%+ relevance across 30 test cases).",
    shortcut: { label: "Explore ShopSphere", sectionId: "projects", projectId: "shopsphere" },
  },
  {
    canonical: "LLM & System Evaluation / Automated Testing",
    category: "Quality & Evaluation",
    patterns: [
      "llm evaluation",
      "evaluation",
      "automated testing",
      "unit tests",
      "testing",
      "test cases",
    ],
    evidenceSummary:
      "Evaluated FoodFlow LLM outputs on 560 reviews, ShopSphere recommendations across 30 test cases, and Feedback Intelligence with 9 passing automated tests.",
    shortcut: { label: "View Achievements", sectionId: "achievements" },
  },
  {
    canonical: "Stripe & Third-Party Integrations",
    category: "Integrations",
    patterns: ["stripe", "payment", "payments", "cloudinary", "nodemailer", "webhook"],
    evidenceSummary:
      "Integrated Stripe checkout, coupon logic, Cloudinary media, and Nodemailer emails in FoodFlow.",
    shortcut: { label: "Explore FoodFlow", sectionId: "projects", projectId: "foodflow" },
  },
  {
    canonical: "Data Structures, Algorithms & CS Fundamentals",
    category: "CS Fundamentals",
    patterns: [
      "data structures",
      "algorithms",
      "dsa",
      "oop",
      "object-oriented",
      "dbms",
      "operating systems",
      "computer networks",
      "problem solving",
    ],
    evidenceSummary:
      "IIIT Tiruchirappalli B.Tech CSE core coursework paired with 300+ LeetCode problems (C++, 1656 rating) and HackerRank Problem Solving (Intermediate).",
    shortcut: { label: "View Education", sectionId: "education" },
  },
];

const UNVERIFIED_REQUIREMENTS: UnverifiedRequirementRule[] = [
  { label: "Kubernetes (K8s)", patterns: ["kubernetes", "k8s"] },
  { label: "Terraform / IaC (non-SAM)", patterns: ["terraform", "ansible", "pulumi"] },
  { label: "Microsoft Azure", patterns: ["azure"] },
  { label: "Google Cloud Platform (GCP)", patterns: ["gcp", "google cloud"] },
  { label: "GraphQL", patterns: ["graphql", "apollo"] },
  { label: "Apache Kafka", patterns: ["kafka"] },
  { label: "Redis", patterns: ["redis"] },
  { label: "Elasticsearch / OpenSearch", patterns: ["elasticsearch", "opensearch"] },
  { label: "PyTorch / TensorFlow / Keras", patterns: ["pytorch", "tensorflow", "keras", "scikit-learn"] },
  { label: "LangChain / LangGraph / LlamaIndex", patterns: ["langchain", "langgraph", "llamaindex"] },
  { label: "Spring Boot / Hibernate", patterns: ["spring boot", "springboot", "hibernate"] },
  { label: "Django / FastAPI", patterns: ["django", "fastapi"] },
  { label: "Go (Production Project Experience)", patterns: ["golang"] },
  { label: "Rust", patterns: ["rust"] },
  { label: "Ruby on Rails", patterns: ["ruby", "rails", "ruby on rails"] },
  { label: "PHP / Laravel", patterns: ["php", "laravel"] },
  { label: "Vue.js / Nuxt / Svelte", patterns: ["vue", "vuejs", "vue.js", "nuxt", "svelte"] },
  { label: "React Native / Flutter / Mobile Native", patterns: ["react native", "flutter", "dart", "swift", "kotlin"] },
  { label: "CI/CD Pipelines (Jenkins / GitHub Actions / GitLab CI)", patterns: ["ci/cd", "cicd", "jenkins", "github actions", "gitlab ci"] },
  { label: "Microservices Orchestration / gRPC", patterns: ["grpc"] },
  { label: "Multiple Years Full-Time Experience", patterns: ["3+ years", "4+ years", "5+ years", "2+ years", "years of experience"] },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/c\+\+/g, " __cpp__ ")
    .replace(/c#/g, " __csharp__ ")
    .replace(/\.net/g, " __dotnet__ ")
    .replace(/asp\.net/g, " __aspnet__ ")
    .replace(/node\.js/g, " __nodejs__ ")
    .replace(/react\.js/g, " __reactjs__ ")
    .replace(/next\.js/g, " __nextjs__ ")
    .replace(/express\.js/g, " __expressjs__ ")
    .replace(/vue\.js/g, " __vuejs__ ");
}

function containsPattern(rawLower: string, normalized: string, pattern: string): boolean {
  const p = pattern.toLowerCase();
  if (p === "c++") return normalized.includes("__cpp__") || /\bcpp\b/.test(normalized);
  if (p === "c#") return normalized.includes("__csharp__") || /\bcsharp\b/.test(normalized);
  if (p === ".net") return normalized.includes("__dotnet__") || /\bdotnet\b/.test(normalized);
  if (p === "asp.net" || p === "asp.net core") {
    return normalized.includes("__aspnet__") || rawLower.includes(p);
  }
  if (p === "node.js") return normalized.includes("__nodejs__") || /\bnodejs\b/.test(rawLower);
  if (p === "react.js") return normalized.includes("__reactjs__") || /\breactjs\b/.test(rawLower);
  if (p === "next.js") return normalized.includes("__nextjs__") || /\bnextjs\b/.test(rawLower);
  if (p === "express.js") return normalized.includes("__expressjs__") || /\bexpressjs\b/.test(rawLower);
  if (p === "vue.js") return normalized.includes("__vuejs__") || /\bvuejs\b/.test(rawLower);
  if (p.includes(" ") || p.includes("/") || p.includes("+") || p.includes("-")) {
    return rawLower.includes(p);
  }
  return new RegExp(`(?<![a-z0-9])${escapeRegex(p)}(?![a-z0-9])`, "i").test(rawLower);
}

const PROJECT_MATCH_HINTS: Record<string, string[]> = {
  foodflow: [
    "react",
    "redux",
    "node",
    "express",
    "mongodb",
    "jwt",
    "rbac",
    "stripe",
    "cloudinary",
    "nodemailer",
    "rest",
    "llm",
    "prompt",
    "json",
    "full stack",
    "full-stack",
    "frontend",
    "backend",
    "mern",
    "ecommerce",
    "e-commerce",
    "ordering",
  ],
  shopsphere: [
    "angular",
    "typescript",
    "asp.net",
    "c#",
    ".net",
    "entity framework",
    "sql server",
    "sql",
    "python",
    "flask",
    "recommendation",
    "recommender",
    "tf-idf",
    "embeddings",
    "semantic",
    "retrieval",
    "jwt",
    "rbac",
    "rest",
    "lighthouse",
    "full stack",
    "full-stack",
    "ai",
  ],
  databasesync: [
    "c#",
    ".net",
    "sql server",
    "mariadb",
    "sql",
    "database",
    "schema",
    "migration",
    "sync",
    "sha-256",
    "hashing",
    "backend",
    "data pipeline",
    "etl",
    "json",
  ],
  "feedback-intelligence": [
    "aws",
    "lambda",
    "api gateway",
    "sqs",
    "dynamodb",
    "cloudwatch",
    "sam",
    "serverless",
    "dlq",
    "event-driven",
    "async",
    "queue",
    "node",
    "llm",
    "sentiment",
    "backend",
    "cloud",
    "testing",
    "automated tests",
  ],
};

function isRoleAligned(projectCategories: string[], role: TargetRole): boolean {
  if (role === "Full-Stack Developer") return projectCategories.includes("Full Stack");
  if (role === "Backend Developer") return projectCategories.includes("Backend");
  if (role === "Frontend Developer") return projectCategories.includes("Frontend");
  if (role === "AI / LLM Engineer") return projectCategories.includes("AI");
  return true;
}

/**
 * Pure local client-side analyzer matching a pasted job description against
 * verified portfolio evidence without external calls or persistence.
 */
export function analyzeJobDescriptionLocally(
  jobDescription: string,
  targetRole: TargetRole,
): PortfolioMatchAnalysis {
  const trimmed = jobDescription.trim();
  const rawLower = trimmed.toLowerCase();
  const normalized = normalizeForMatch(trimmed);

  const isTooShort = trimmed.length < 18 || trimmed.split(/\s+/).length < 3;

  const matchedSkills: MatchedSkillItem[] = [];
  for (const rule of VERIFIED_SKILL_RULES) {
    if (rule.patterns.some((p) => containsPattern(rawLower, normalized, p))) {
      matchedSkills.push({
        skill: rule.canonical,
        category: rule.category,
        evidenceSummary: rule.evidenceSummary,
        shortcut: rule.shortcut,
      });
    }
  }

  const unmatchedRequirements: UnmatchedRequirement[] = [];
  for (const gapRule of UNVERIFIED_REQUIREMENTS) {
    if (gapRule.patterns.some((p) => containsPattern(rawLower, normalized, p))) {
      unmatchedRequirements.push({
        term: gapRule.label,
        status: "Not evidenced in this portfolio.",
      });
    }
  }

  // Handle "Go" carefully: HackerRank Go (Intermediate) certification exists, but no production Go project
  if (
    /\bgo\b/.test(rawLower) &&
    (rawLower.includes("golang") || /\bgo\b\s+(developer|engineer|backend|microservices|api)/i.test(trimmed)) &&
    !unmatchedRequirements.some((u) => u.term.startsWith("Go "))
  ) {
    unmatchedRequirements.push({
      term: "Go (Production Project Experience — holds HackerRank Go (Intermediate) cert only)",
      status: "Not evidenced in this portfolio.",
    });
  }

  const matchedTokens = matchedSkills.map((m) => m.skill.toLowerCase());

  const relevantProjects: RelevantProjectMatch[] = PROJECTS_DATA.map((project) => {
    const hints = PROJECT_MATCH_HINTS[project.id] ?? [];
    const matchedTerms = new Set<string>();

    for (const hint of hints) {
      if (containsPattern(rawLower, normalized, hint)) {
        matchedTerms.add(hint);
      }
    }
    for (const tech of project.technologies) {
      if (containsPattern(rawLower, normalized, tech)) {
        matchedTerms.add(tech);
      }
    }

    const roleAligned = isRoleAligned(project.categories, targetRole);
    const score = matchedTerms.size * 3 + (roleAligned ? 2 : 0);

    return {
      project,
      matchedTerms: Array.from(matchedTerms).slice(0, 6),
      score,
      roleAligned,
    };
  })
    .filter((entry) => entry.matchedTerms.length > 0 || (isTooShort ? false : entry.roleAligned))
    .sort((a, b) => b.score - a.score)
    .map((entry) => ({
      id: entry.project.id,
      title: entry.project.title,
      subtitle: entry.project.subtitle,
      matchedTerms: entry.matchedTerms,
      evidenceSummary: entry.project.description,
      links: [
        {
          label: `Explore ${entry.project.title}`,
          shortcut: { label: `Explore ${entry.project.title}`, sectionId: "projects", projectId: entry.project.id },
        },
        {
          label: "Open Case Study",
          shortcut: {
            label: `Open ${entry.project.title} Case Study`,
            sectionId: "projects",
            projectId: entry.project.id,
            openCaseStudy: true,
          },
        },
      ],
    }));

  const exp = EXPERIENCE_DATA[0];
  const expTerms = ["react", "redux", "node", "express", "mongodb", "jwt", "rbac", "stripe", "rest", "api", "llm", "full stack", "full-stack", "intern"];
  const matchedExpTerms = expTerms.filter((term) => containsPattern(rawLower, normalized, term));

  const relevantExperience: RelevantExperienceMatch | null =
    exp &&
    (matchedExpTerms.length > 0 ||
      targetRole === "Full-Stack Developer" ||
      targetRole === "Frontend Developer" ||
      targetRole === "Backend Developer" ||
      targetRole === "Software Engineer" ||
      targetRole === "AI / LLM Engineer")
      ? {
          role: exp.role,
          company: exp.company,
          period: exp.period,
          matchedTerms: matchedExpTerms,
          evidenceBullets: exp.bullets.slice(0, 3),
          shortcut: { label: "Explore Experience", sectionId: "experience" },
        }
      : null;

  const supportingEvidence: SupportingEvidenceItem[] = [];

  supportingEvidence.push({
    title: `${EDUCATION_DATA.degree} · ${EDUCATION_DATA.shortName}`,
    detail: `CGPA ${EDUCATION_DATA.cgpa} (${EDUCATION_DATA.period}) — Coursework: ${EDUCATION_DATA.coursework.join(", ")}.`,
    shortcut: { label: "View Education", sectionId: "education" },
  });

  supportingEvidence.push({
    title: `LeetCode (${ACHIEVEMENTS_DATA.leetcode.problemsSolved} Problems · ${ACHIEVEMENTS_DATA.leetcode.contestRating} Rating)`,
    detail: `Solved in ${ACHIEVEMENTS_DATA.leetcode.language} covering ${ACHIEVEMENTS_DATA.leetcode.topics.join(", ")}.`,
    shortcut: { label: "View Achievements", sectionId: "achievements" },
  });

  if (
    matchedTokens.length > 0 ||
    /\b(leadership|communication|teamwork|stakeholder|ownership|collaboration|management)\b/i.test(trimmed)
  ) {
    supportingEvidence.push({
      title: LEADERSHIP_DATA.role,
      detail: LEADERSHIP_DATA.highlights[0],
      shortcut: { label: "View Leadership", sectionId: "leadership" },
    });
  }

  const totalCerts = ACHIEVEMENTS_DATA.certifications.reduce(
    (sum, group) => sum + group.credentials.length,
    0,
  );
  supportingEvidence.push({
    title: `${totalCerts} Technical Certifications`,
    detail: ACHIEVEMENTS_DATA.certifications
      .map((g) => `${g.provider}: ${g.credentials.join(", ")}`)
      .join(" | "),
    shortcut: { label: "View Achievements", sectionId: "achievements" },
  });

  const detectedTermCount = matchedSkills.length + unmatchedRequirements.length;
  const evidencedTermCount = matchedSkills.length;

  return {
    targetRole,
    matchedSkills,
    relevantProjects,
    relevantExperience,
    supportingEvidence,
    unmatchedRequirements,
    detectedTermCount,
    evidencedTermCount,
    isTooShort,
    methodologyNote:
      "Transparency note: Computed 100% locally in your browser by matching technical keywords and role domains against documented skills, 4 featured projects, internship work, academics, and certifications. This highlights verified evidence only — never a hiring prediction.",
  };
}
