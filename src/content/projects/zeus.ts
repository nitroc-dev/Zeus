import type { ProjectSource } from "@/types";

export const zeus: ProjectSource = {
  id: "zeus",
  god: {
    id: "zeus",
    greek: "Ζεύς",
    en: {
      domain: "King of the gods, ruler of Olympus",
      why: "The portfolio sits above every other project and presents them, so it takes the name of the god who rules over the rest.",
    },
    fr: {
      domain: "Roi des dieux, maître de l'Olympe",
      why: "Le portfolio chapeaute tous les autres projets et les présente : il prend le nom du dieu qui règne sur les autres.",
    },
  },
  year: "2026",
  status: "live",
  role: "Solo",
  isFeatured: true,
  version: "v2.1",
  category: "portfolio",
  websiteUrl: "https://nitroc.xyz",
  repositoryUrl: "https://github.com/nitroc-dev/zeus",
  tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  techStack: [
    {
      name: "Next.js",
      en: {
        reason:
          "App Router and server components render almost everything on the server, and next-intl plugs straight into them for EN/FR. Deployed on Vercel with no backend to maintain.",
      },
      fr: {
        reason:
          "L'App Router et les server components rendent presque tout côté serveur, et next-intl s'y intègre directement pour l'EN/FR. Déployé sur Vercel, sans backend à maintenir.",
      },
    },
    {
      name: "TypeScript",
      en: {
        reason:
          "Strict mode catches entire classes of bugs at compile time - especially critical when juggling bilingual content with complex type shapes across locales.",
      },
      fr: {
        reason:
          "Le mode strict détecte des catégories entières de bugs à la compilation - particulièrement utile quand on jongle avec du contenu bilingue et des types complexes entre locales.",
      },
    },
    {
      name: "Tailwind CSS",
      en: {
        reason:
          "Utility classes live next to markup - no separate stylesheet to maintain. Tailwind v4's engine purges everything unused, landing under 10 kB of CSS in prod.",
      },
      fr: {
        reason:
          "Les classes utilitaires restent dans le markup - pas de feuille de style séparée. Le moteur Tailwind v4 purge tout l'inutilisé, moins de 10 kB de CSS en prod.",
      },
    },
    {
      name: "next-intl",
      en: {
        reason:
          "Works natively with async RSC and the App Router. Alternatives like next-i18next required client wrappers that broke server component boundaries.",
      },
      fr: {
        reason:
          "Fonctionne nativement avec les RSC asynchrones et l'App Router. Les alternatives comme next-i18next nécessitaient des wrappers client incompatibles avec les server components.",
      },
    },
  ],
  lighthouse: {
    date: "2026-10-29",
    version: "13.5.0",
    reportUrl: "https://pagespeed.web.dev/analysis/https-nitroc-xyz/ami4glr0de",
    mobile: {
      performance: 99,
      accessibility: 100,
      bestPractices: 100,
      seo: 100,
      fcp: 0.9,
      lcp: 2.3,
      tbt: 0,
      cls: 0,
      si: 1.1,
    },
    desktop: {
      performance: 100,
      accessibility: 100,
      bestPractices: 100,
      seo: 100,
      fcp: 0.2,
      lcp: 0.4,
      tbt: 0,
      cls: 0.001,
      si: 0.5,
    },
  },
  en: {
    name: "Zeus",
    description:
      "My personal portfolio - the site you're on right now. Built with Next.js, Tailwind CSS, and next-intl for bilingual support.",
    longDescription:
      "Zeus is my personal portfolio: a bilingual (EN/FR) Next.js site with a project showcase, a /uses page and a ⌘K jump menu. It runs on my own design system, shared with Helios, and has no backend.",
    problem:
      "My old portfolio was a generic template that didn't show how I actually build.",
    goal: "A fast, bilingual site that presents my work clearly, with no backend to maintain.",
    highlights: [
      "Bilingual EN/FR with next-intl",
      "Lighthouse 100 in every category on desktop, 99 on mobile performance",
      "No backend: no forms, database or API routes",
      "Built on my own design system, shared with Helios",
    ],
    timeline: "2 weeks",
  },
  fr: {
    name: "Zeus",
    description:
      "Mon portfolio personnel - le site sur lequel vous vous trouvez. Construit avec Next.js, Tailwind CSS et next-intl pour le support bilingue.",
    longDescription:
      "Zeus est mon portfolio personnel : un site Next.js bilingue (EN/FR) avec une vitrine de projets, une page /uses et un menu de navigation ⌘K. Il repose sur mon propre design system, partagé avec Helios, et n'a aucun backend.",
    problem:
      "Mon ancien portfolio était un template générique qui ne montrait pas ma façon de construire.",
    goal: "Un site rapide et bilingue qui présente clairement mon travail, sans backend à maintenir.",
    highlights: [
      "Bilingue FR/EN avec next-intl",
      "Lighthouse 100 dans toutes les catégories sur ordinateur, 99 en performance mobile",
      "Aucun backend : ni formulaire, ni base de données, ni route API",
      "Construit sur mon propre design system, partagé avec Helios",
    ],
    timeline: "2 semaines",
  },
};
