import type { ExperienceItem } from "@/types/portfolio";

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "MERN Stack Intern",
    company: "Web Stack Academy",
    period: "June 2026 – July 2026",
    projectTitle: "FoodFlow – AI Food Ordering App",
    bullets: [
      "Owned end-to-end delivery of FoodFlow as an internship engineering project across React.js/Redux Toolkit frontend workflows, Node.js/Express.js services, and MongoDB schemas.",
      "Implemented RESTful APIs across 5 operational domains (users, restaurants, menus, cart, orders) secured with JWT-protected routes and role-based access control (RBAC).",
      "Integrated asynchronous third-party workflows including Stripe payments, promotional coupons, Cloudinary image storage, Nodemailer transactional emails, and Vercel deployment.",
      "Delivered and benchmarked 2 LLM workflows (prompt engineering, tool use, context memory, schema-validated JSON), evaluating consistency and relevance against a 560-review dataset spanning 8 restaurants.",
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
