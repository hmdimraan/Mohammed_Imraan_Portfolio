import type { AchievementsData } from "@/types/portfolio";

export const ACHIEVEMENTS_DATA: AchievementsData = {
  leetcode: {
    problemsSolved: "300+",
    contestRating: "1656",
    language: "C++",
    summary:
      "Consistent competitive programming practice in C++ focused on algorithmic problem solving across trees, graphs, search, and dynamic programming.",
    topics: [
      "Data Structures",
      "Algorithms",
      "Graphs",
      "Binary Search",
      "Sorting",
      "Dynamic Programming",
    ],
  },
  certifications: [
    {
      provider: "InsiderOne",
      credentials: ["Python", "LLM Evaluation", "Prompt Design", "Research"],
      verificationUrl: null,
    },
    {
      provider: "HackerRank",
      credentials: [
        "Software Engineer",
        "Frontend Developer (React)",
        "REST API (Intermediate)",
        "Node.js (Intermediate)",
        "Angular (Intermediate)",
        "JavaScript (Intermediate)",
        "SQL (Advanced)",
        "Go (Intermediate)",
        "Problem Solving (Intermediate)",
      ],
      verificationUrl: null,
    },
  ],
};
