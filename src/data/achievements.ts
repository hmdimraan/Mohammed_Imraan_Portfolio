import type { AchievementsData } from "@/types/portfolio";

export const ACHIEVEMENTS_DATA: AchievementsData = {
  leetcode: {
    problemsSolved: "300+",
    contestRating: "1656",
    language: "C++",
    summary:
      "Solved 300+ LeetCode problems using C++ and achieved a 1656 LeetCode contest rating, demonstrating proficiency in algorithmic problem solving and complexity analysis.",
    topics: [
      "Data Structures",
      "Algorithms",
      "Complexity Analysis",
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
