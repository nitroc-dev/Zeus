import type { ExperienceSource } from "@/types";

export const experiences: ExperienceSource[] = [
  {
    id: "eachstapp-fullstack",
    companyName: "Eachstapp",
    experienceType: "work",
    startDate: "2024-10-01",
    websiteUrl: "https://eachstapp.com",
    en: {
      name: "Software Engineer",
      description:
        "Build and run a B2B SaaS for mediation services, now used by 7 services. Ship React Native apps (bare and Expo) in sports and travel, owning App Store and Google Play releases. Make architecture and data-model decisions on new features, deploy and maintain production systems, and work directly with clients on requirements, demos and support.",
      location: "Brussels, Belgium",
    },
    fr: {
      name: "Software Engineer",
      description:
        "Développement et exploitation d'un SaaS B2B pour services de médiation, utilisé par 7 services. Livraison d'applications React Native (bare et Expo) dans le sport et le voyage, avec gestion des publications App Store et Google Play. Décisions d'architecture et de modèle de données sur les nouvelles fonctionnalités, déploiement et maintenance en production, et travail direct avec les clients sur les besoins, démos et support.",
      location: "Bruxelles, Belgique",
    },
  },
  {
    id: "eachstapp-internship",
    companyName: "Eachstapp",
    experienceType: "internship",
    startDate: "2024-01-01",
    endDate: "2024-05-31",
    websiteUrl: "https://eachstapp.com",
    en: {
      name: "Software Engineer Intern",
      description:
        "Delivered features on client web and mobile projects in TypeScript, React and React Native.",
      location: "Brussels, Belgium",
    },
    fr: {
      name: "Software Engineer (Stage)",
      description:
        "Développement de fonctionnalités sur des projets web et mobiles clients en TypeScript, React et React Native.",
      location: "Bruxelles, Belgique",
    },
  },
  {
    id: "vinci-education",
    companyName: "Institut Paul Lambin (Haute École Léonard de Vinci)",
    experienceType: "education",
    startDate: "2021-09-01",
    endDate: "2024-06-30",
    websiteUrl: "https://www.vinci.be",
    en: {
      name: "Bachelor in Business Computing",
      description:
        "Three-year professional bachelor (Informatique de gestion) covering programming, databases, web development and software engineering. Team projects included a Stack Overflow clone in JavaScript. Final-year internship at Eachstapp, where I was hired afterwards.",
      location: "Brussels, Belgium",
    },
    fr: {
      name: "Bachelier en Informatique de gestion",
      description:
        "Bachelier professionnalisant en trois ans couvrant la programmation, les bases de données, le développement web et le génie logiciel. Projets en équipe, dont un clone de Stack Overflow en JavaScript. Stage de fin d'études chez Eachstapp, où j'ai été engagé ensuite.",
      location: "Bruxelles, Belgique",
    },
  },
];
