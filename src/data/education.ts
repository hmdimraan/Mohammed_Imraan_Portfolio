import type { EducationData } from "@/types/portfolio";

export const EDUCATION_DATA: EducationData = {
  institution: "Indian Institute of Information Technology, Tiruchirappalli (IIITT)",
  shortName: "IIIT Tiruchirappalli",
  degree: "B.Tech – Computer Science and Engineering",
  period: "2023 – 2027",
  cgpa: "7.6 / 10",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming (OOP)",
    "Database Management Systems (DBMS)",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
  ],
  schooling: [
    {
      level: "Class XII",
      institution: "Velammal Higher Secondary School, Chennai, Tamil Nadu",
      period: "2022–2023",
      result: "85%",
    },
    {
      level: "Class X",
      institution: "Velammal Higher Secondary School, Chennai, Tamil Nadu",
      period: "2020–2021",
      result: "All Pass (COVID-19 Assessment)",
    },
  ],
};
