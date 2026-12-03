import type { ExperienceItem } from "@/types/portfolio";

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "MERN Stack Intern",
    company: "Web Stack Academy",
    period: "June 2026 – July 2026",
    projectTitle: "FoodFlow – AI Food Ordering App",
    bullets: [
      "Developed FoodFlow end to end using React.js, Redux Toolkit, Node.js, Express.js and MongoDB, building centralized state management and RESTful APIs across 5 domains: users, restaurants, menus, cart and orders.",
      "Secured the application with JWT-protected routes and role-based access control, handled asynchronous API operations, and integrated Stripe payments, Cloudinary, Nodemailer, coupons and Vercel deployment.",
      "Built 2 LLM workflows using prompt engineering, tool use, context memory and structured JSON: food metadata generation (5 schema-validated attributes, including tags and allergens) and review sentiment, summary and topic analysis.",
      "Evaluated LLM output consistency and relevance using a 560-review dataset spanning 8 restaurants.",
    ],
    technologies: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "RBAC",
      "Stripe",
      "Cloudinary",
      "Nodemailer",
      "Vercel",
      "LLM Workflows",
    ],
    githubUrl: "https://github.com/hmdimraan/FoodDeliveryApp",
    liveDemoUrl: "https://food-delivery-emqd5n3d5-hmdimraan.vercel.app/",
  },
];
