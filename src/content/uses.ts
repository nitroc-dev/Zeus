import type { UseSectionSource } from "@/types";

export const usesSections: UseSectionSource[] = [
  {
    id: "hardware",
    en: { title: "Hardware" },
    fr: { title: "Matériel" },
    items: [
      {
        en: {
          name: "Custom PC",
          sub: "Windows desktop",
          why: "Custom-built Windows desktop - AMD Ryzen 7 3700X, RTX 2060 Super, 32 GB RAM.",
        },
        fr: {
          name: "PC sur mesure",
          sub: "PC Windows",
          why: "PC Windows assemblé sur mesure - AMD Ryzen 7 3700X, RTX 2060 Super, 32 Go de RAM.",
        },
      },
      {
        en: {
          name: 'Samsung Odyssey G7 28"',
          sub: "4K monitor",
          why: "LS28AG700N - 4K at 144Hz. Sharp text for code and plenty of room for side-by-side layouts.",
        },
        fr: {
          name: 'Samsung Odyssey G7 28"',
          sub: "Écran 4K",
          why: "LS28AG700N - 4K à 144Hz. Texte net pour le code et assez d'espace pour travailler côte à côte.",
        },
      },
      {
        en: {
          name: "Mechanical keyboard",
          sub: "Keyboard",
          why: "Solid mechanical keyboard. Reliable and no-nonsense.",
        },
        fr: {
          name: "Clavier mécanique",
          sub: "Clavier",
          why: "Clavier mécanique solide. Fiable et sans chichis.",
        },
      },
      {
        en: {
          name: "Logitech G502 Lightspeed",
          sub: "Mouse",
          why: "Wireless, comfortable for long sessions, and the extra buttons are mapped to editor shortcuts.",
        },
        fr: {
          name: "Logitech G502 Lightspeed",
          sub: "Souris",
          why: "Sans fil, confortable sur de longues sessions, et les boutons supplémentaires sont mappés sur des raccourcis d'éditeur.",
        },
      },
    ],
  },
  {
    id: "editor",
    en: { title: "Editor and terminal" },
    fr: { title: "Éditeur et terminal" },
    items: [
      {
        en: {
          name: "VS Code",
          sub: "Editor",
          why: "Primary editor for web work. Copilot, Biome, GitLens extensions.",
        },
        fr: {
          name: "VS Code",
          sub: "Éditeur",
          why: "Éditeur principal pour le web. Extensions Copilot, Biome, GitLens.",
        },
      },
      {
        en: {
          name: "Warp",
          sub: "Terminal",
          why: "Fast, modern terminal with blocks, command search and good defaults out of the box.",
        },
        fr: {
          name: "Warp",
          sub: "Terminal",
          why: "Terminal moderne et rapide, avec blocs, recherche de commandes et de bons réglages par défaut.",
        },
      },
      {
        en: {
          name: "Dark 2026",
          sub: "Theme",
          why: "VS Code's Dark 2026 theme. Easy on the eyes for long sessions.",
        },
        fr: {
          name: "Dark 2026",
          sub: "Thème",
          why: "Le thème Dark 2026 de VS Code. Agréable pour les longues sessions.",
        },
      },
      {
        en: {
          name: "JetBrains Mono",
          sub: "Font",
          why: "JetBrains Mono everywhere - great ligatures, very readable.",
        },
        fr: {
          name: "JetBrains Mono",
          sub: "Police",
          why: "JetBrains Mono partout - excellentes ligatures, très lisible.",
        },
      },
    ],
  },
  {
    id: "software",
    en: { title: "Daily software" },
    fr: { title: "Logiciels quotidiens" },
    items: [
      {
        en: {
          name: "Firefox",
          sub: "Browser",
          why: "Fast, privacy-friendly, and great DevTools. My daily driver.",
        },
        fr: {
          name: "Firefox",
          sub: "Navigateur",
          why: "Rapide, respectueux de la vie privée et excellents DevTools. Mon navigateur quotidien.",
        },
      },
      {
        en: {
          name: "Helios",
          sub: "Launcher",
          why: "My own app and file launcher, built in Rust as part of Helios.",
        },
        fr: {
          name: "Helios",
          sub: "Lanceur",
          why: "Mon propre lanceur d'applications et de fichiers, écrit en Rust dans le cadre de Helios.",
        },
      },
      {
        en: {
          name: "Obsidian",
          sub: "Notes",
          why: "Local-first markdown notes. Fast, extensible, and my files stay on my machine.",
        },
        fr: {
          name: "Obsidian",
          sub: "Notes",
          why: "Notes markdown local-first. Rapide, extensible et mes fichiers restent sur ma machine.",
        },
      },
    ],
  },
  {
    id: "devstack",
    en: { title: "Dev stack" },
    fr: { title: "Stack de développement" },
    items: [
      {
        en: {
          name: "Next.js",
          sub: "Framework",
          why: "Go-to React framework. App router, server components, RSC.",
        },
        fr: {
          name: "Next.js",
          sub: "Framework",
          why: "Framework React de référence. App router, server components, RSC.",
        },
      },
      {
        en: {
          name: "React",
          sub: "UI library",
          why: "Component model for all frontends. Combined with Next.js or standalone.",
        },
        fr: {
          name: "React",
          sub: "Bibliothèque d'interface",
          why: "Modèle de composants pour tous les frontends. Combiné avec Next.js ou seul.",
        },
      },
      {
        en: {
          name: ".NET",
          sub: "Backend",
          why: "Backend APIs and services. Clean architecture, EF Core.",
        },
        fr: {
          name: ".NET",
          sub: "Backend",
          why: "APIs et services backend. Architecture propre, EF Core.",
        },
      },
      {
        en: {
          name: "TypeScript",
          sub: "Language",
          why: "Strict mode everywhere. Catches issues early.",
        },
        fr: {
          name: "TypeScript",
          sub: "Langage",
          why: "Mode strict partout. Détecte les problèmes tôt.",
        },
      },
      {
        en: {
          name: "PostgreSQL",
          sub: "Database",
          why: "Default relational database. Reliable and well-supported.",
        },
        fr: {
          name: "PostgreSQL",
          sub: "Base de données",
          why: "Base de données relationnelle par défaut. Fiable et bien supportée.",
        },
      },
      {
        en: {
          name: "Docker",
          sub: "Containers",
          why: "Containerised dev environments and deployments.",
        },
        fr: {
          name: "Docker",
          sub: "Conteneurs",
          why: "Environnements de développement et déploiements conteneurisés.",
        },
      },
    ],
  },
  {
    id: "homelab",
    en: { title: "Homelab" },
    fr: { title: "Homelab" },
    items: [
      {
        en: {
          name: "NITROC-SERVER",
          sub: "TrueNAS SCALE",
          why: "Main home server on TrueNAS SCALE with a ZFS pool for storage and containerised services.",
        },
        fr: {
          name: "NITROC-SERVER",
          sub: "TrueNAS SCALE",
          why: "Serveur principal sous TrueNAS SCALE avec un pool ZFS pour le stockage et les services conteneurisés.",
        },
      },
      {
        en: {
          name: "Traefik + Cloudflare",
          sub: "Reverse proxy",
          why: "Traefik managed in Portainer, with a Cloudflare DNS-01 wildcard certificate for *.nitroc.xyz.",
        },
        fr: {
          name: "Traefik + Cloudflare",
          sub: "Reverse proxy",
          why: "Traefik géré via Portainer, avec un certificat wildcard Cloudflare DNS-01 pour *.nitroc.xyz.",
        },
      },
      {
        en: {
          name: "Raspberry Pi 5 & 4B",
          sub: "Network services",
          why: "Small always-on boxes for network services like AdGuard.",
        },
        fr: {
          name: "Raspberry Pi 5 & 4B",
          sub: "Services réseau",
          why: "Petites machines toujours allumées pour les services réseau comme AdGuard.",
        },
      },
      {
        en: {
          name: 'Lab Rax 10"',
          sub: "Rack",
          why: "3D-printed 5U 10-inch rack holding the network core.",
        },
        fr: {
          name: 'Lab Rax 10"',
          sub: "Rack",
          why: "Rack 10 pouces 5U imprimé en 3D qui accueille le cœur du réseau.",
        },
      },
      {
        en: {
          name: "2.5GbE PoE+ switch",
          sub: "Network",
          why: "Unmanaged 5-port 2.5Gb switch with PoE+ for the Pis.",
        },
        fr: {
          name: "Switch 2,5GbE PoE+",
          sub: "Réseau",
          why: "Switch non managé 5 ports 2,5 Gb avec PoE+ pour les Pi.",
        },
      },
    ],
  },
];
