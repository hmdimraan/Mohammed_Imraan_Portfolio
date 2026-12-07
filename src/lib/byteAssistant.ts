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
): AssistantReply {
  const trimmed = rawQuery.trim();
  const normalized = normalizeText(trimmed);
  const expanded = expandQuery(normalized);
  const tokens = tokenize(expanded);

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
      nextContext: context,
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
      return buildUnknownReply(context);
    }
  }

  // Specific skill lookup (positive OR documented negative for unverified tech)
  const skillReply = matchSpecificSkillQuestion(expanded);
  if (skillReply) return skillReply;

  // Contextual follow-up resolution
  const followUpReply = handleFollowUpQuestion(expanded, context);
  if (followUpReply) return followUpReply;

  // Score all records
  const scored = BYTE_KNOWLEDGE_BASE.map((record) => ({
    record,
    score: scoreRecord(record, expanded, tokens),
  }))
    .filter((entry) => entry.score >= 4)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return buildUnknownReply(context);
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
    const r1 = tailorRecordReply(primary.record, expanded, context);
    const r2 = tailorRecordReply(secondary.record, expanded, context);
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

  return tailorRecordReply(primary.record, expanded, context);
}
