import type { SkillCategorySource } from "@/types";

export const skillCategories: SkillCategorySource[] = [
  {
    id: "languages",
    technologies: [
      "TypeScript",
      "JavaScript",
      "C#",
      "SQL",
      "HTML",
      "CSS",
      "Java",
      "C",
    ],
    en: { label: "Languages" },
    fr: { label: "Langages" },
  },
  {
    id: "frameworks",
    technologies: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      ".NET",
      "EF Core",
    ],
    en: { label: "Frameworks and libraries" },
    fr: { label: "Frameworks et bibliothèques" },
  },
  {
    id: "tools",
    technologies: [
      "PostgreSQL",
      "SQL Server",
      "Azure",
      "Vercel",
      "Docker",
      "Git",
      "GitHub Actions",
    ],
    en: { label: "Tools and databases" },
    fr: { label: "Outils et bases de données" },
  },
];
