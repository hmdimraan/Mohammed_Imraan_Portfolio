export interface GitHubRepoItem {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  homepage: string | null;
  updatedAt: string;
}

export interface GitHubRepositoriesSnapshot {
  source: "live" | "fallback";
  profileUrl: string;
  repositories: GitHubRepoItem[];
}

export const GITHUB_PROFILE_URL = "https://github.com/hmdimraan";

export const FEATURED_REPO_NAMES = [
  "Mohammed_Imraan_Portfolio",
  "Feedback-Intelligence-Serverless",
  "DatabaseSync",
  "FoodDeliveryApp",
  "ShopSphere",
  "EcommerceAPI",
] as const;

/**
 * Verified snapshot of public GitHub repositories for @hmdimraan.
 * Used on initial render and as graceful fallback if GitHub is unreachable or rate-limited.
 */
export const VERIFIED_GITHUB_FALLBACK: GitHubRepositoriesSnapshot = {
  source: "fallback",
  profileUrl: GITHUB_PROFILE_URL,
  repositories: [
    {
      name: "Mohammed_Imraan_Portfolio",
      description: "Personal portfolio of Mohammed Imraan H | Full-Stack & AI Developer",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/Mohammed_Imraan_Portfolio",
      homepage: "https://mohammed-imraan-portfolio.vercel.app",
      updatedAt: "2026-12-03T07:41:39Z",
    },
    {
      name: "Feedback-Intelligence-Serverless",
      description:
        "Event-driven serverless backend for AI-powered customer feedback analysis using AWS Lambda, SQS, DynamoDB and an LLM API.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/Feedback-Intelligence-Serverless",
      homepage: null,
      updatedAt: "2026-11-27T08:04:17Z",
    },
    {
      name: "DatabaseSync",
      description: "SQL Server to MariaDB database synchronization tool built with C# and .NET",
      language: "C#",
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/DatabaseSync",
      homepage: null,
      updatedAt: "2026-08-11T21:18:09Z",
    },
    {
      name: "FoodDeliveryApp",
      description:
        "Full-stack food delivery application with React, Node.js, MongoDB and AI-powered features",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/FoodDeliveryApp",
      homepage: "https://food-delivery-app-tau-seven.vercel.app",
      updatedAt: "2026-08-11T17:48:20Z",
    },
    {
      name: "ShopSphere",
      description:
        "AI-powered full-stack eCommerce platform built with Angular, ASP.NET Core, SQL Server, and Python featuring hybrid recommendation systems and modern shopping experience.",
      language: null,
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/ShopSphere",
      homepage: null,
      updatedAt: "2026-08-08T14:05:59Z",
    },
    {
      name: "EcommerceAPI",
      description:
        "ASP.NET Core Web API for ShopSphere providing secure authentication, product management, shopping cart, orders, reviews, invoice generation, and AI recommendation integration.",
      language: "C#",
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/EcommerceAPI",
      homepage: null,
      updatedAt: "2026-07-31T19:14:18Z",
    },
    {
      name: "ecommerce-web",
      description:
        "Modern Angular frontend for ShopSphere featuring responsive UI, JWT authentication, shopping cart, order management, AI-powered recommendations, reviews, and PDF invoice downloads.",
      language: "CSS",
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/ecommerce-web",
      homepage: "https://ecommerce-web-hmdimraan.vercel.app",
      updatedAt: "2026-07-31T19:14:01Z",
    },
    {
      name: "recommendation-system",
      description:
        "Python-based hybrid recommendation engine combining content-based filtering, user activity, frequently bought together, and trending analysis for personalized product recommendations.",
      language: "Python",
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/recommendation-system",
      homepage: null,
      updatedAt: "2026-07-31T19:09:47Z",
    },
    {
      name: "cloudscalex-microservices-platform",
      description:
        "CloudScaleX – Production-Grade Microservices SaaS Platform (JWT Auth, Spring Boot 4, PostgreSQL, Redis, Role-Based Security)",
      language: null,
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/cloudscalex-microservices-platform",
      homepage: null,
      updatedAt: "2026-02-14T14:13:03Z",
    },
    {
      name: "devboard-architecture",
      description:
        "Advanced Kanban task management system built with React. Implements reducer-based state history, drag-and-drop across normalized columns, optimistic async simulation, and scalable frontend architecture patterns.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/devboard-architecture",
      homepage: null,
      updatedAt: "2026-02-13T20:09:26Z",
    },
    {
      name: "Route_optimizer",
      description:
        "A Google Maps–like route optimization system that computes shortest paths using Dijkstra’s algorithm, displaying best and alternative routes with distance, time, and traffic visualization.",
      language: "C++",
      stars: 0,
      forks: 0,
      url: "https://github.com/hmdimraan/Route_optimizer",
      homepage: null,
      updatedAt: "2026-01-28T18:15:37Z",
    },
  ],
};
