import type { ProfileData } from "@/types/portfolio";

export const PROFILE_DATA: ProfileData = {
  name: "Mohammed Imraan H",
  shortName: "Mohammed Imraan",
  initials: "MI",
  roleTitle:
    "CS undergraduate building and deploying full-stack applications, REST APIs, and AI-powered systems.",
  summary:
    "Computer Science undergraduate at IIIT Tiruchirappalli building full-stack applications, REST APIs, LLM workflows, hybrid recommendation engines, secure authentication and authorization, cloud serverless pipelines, and third-party integrations. Strong foundation in data structures, algorithms, DBMS, and software engineering.",
  institutionShort: "IIIT Tiruchirappalli",
  email: "h.md.imraan309@gmail.com",
  phone: "8667293519",
  profileImage: {
    src: "/images/profile-cinematic.png",
    alt: "Portrait photograph of Mohammed Imraan H",
    width: 784,
    height: 1024,
  },
  resumePdfUrl: "/resume/Mohammed_Imraan_resume_3.pdf",
  resumeFileName: "Mohammed_Imraan_resume_3.pdf",
  quickProof: [
    { label: "LeetCode Problems Solved", value: "300+" },
    { label: "Contest Rating", value: "1656" },
    { label: "B.Tech CSE · CGPA", value: "IIITT · 7.6 / 10" },
  ],
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/mohammed-imraan-7a6388313/",
    },
    { id: "github", label: "GitHub", url: "https://github.com/hmdimraan" },
    { id: "leetcode", label: "LeetCode", url: "https://leetcode.com/u/hmdimraan/" },
  ],
};
