import type { ProjectSource } from "@/types";

export const iris: ProjectSource = {
  id: "iris",
  god: {
    id: "iris",
    greek: "Ἶρις",
    en: {
      domain:
        "Goddess of the rainbow and messenger of the gods, linking Olympus to the world below",
      why: "Iris carries my projects between me, Claude and Helios: it serves boards to Claude over MCP and sends task deadlines to Helios's calendar. It takes the name of the messenger who links the gods.",
    },
    fr: {
      domain:
        "Déesse de l'arc-en-ciel et messagère des dieux, qui relie l'Olympe au monde d'en bas",
      why: "Iris fait circuler mes projets entre moi, Claude et Helios : elle sert les tableaux à Claude via MCP et envoie les échéances au calendrier de Helios. Elle porte le nom de la messagère qui relie les dieux.",
    },
  },
  year: "2026",
  status: "live",
  role: "Solo",
  isFeatured: true,
  version: "v2.0",
  category: "tool",
  tags: ["Tauri 2", "Rust", "React 19", "SQLite", "MCP"],
  techStack: [
    {
      name: "Markdown + YAML",
      en: {
        reason:
          "Projects stay readable in any editor and outlive the app. Claude and git can read them too. The app is a view and a validator on top of the files, not a database.",
      },
      fr: {
        reason:
          "Les projets restent lisibles dans n'importe quel éditeur et survivent à l'app. Claude et git peuvent aussi les lire. L'app est une vue et un validateur au-dessus des fichiers, pas une base de données.",
      },
    },
    {
      name: "Rust",
      en: {
        reason:
          "One validator for every write, from the window or from MCP. It preserves unknown keys and the markdown body, uses a fixed key order, and refuses parent loops.",
      },
      fr: {
        reason:
          "Un seul validateur pour chaque écriture, depuis la fenêtre ou MCP. Il préserve les clés inconnues et le corps markdown, garde un ordre de clés fixe et refuse les boucles de parenté.",
      },
    },
    {
      name: "SQLite FTS5",
      en: {
        reason:
          "A disposable index for search across projects, tasks and docs, ignoring accents and case and matching word prefixes. It can be deleted and rebuilt from the files at any time.",
      },
      fr: {
        reason:
          "Un index jetable pour la recherche dans les projets, tâches et docs, sans tenir compte des accents ni de la casse, avec correspondance par préfixe. Il peut être supprimé et reconstruit depuis les fichiers à tout moment.",
      },
    },
    {
      name: "MCP",
      en: {
        reason:
          "A separate stdio process that works with the app closed. Claude gets a briefing on a project in one read, works on its board and docs, and keeps decisions in a memory file for the next session. It can never delete anything, start a print or touch the network.",
      },
      fr: {
        reason:
          "Un processus stdio séparé qui fonctionne app fermée. Claude reçoit l'état d'un projet en une lecture, travaille sur son tableau et ses docs, et garde les décisions dans un fichier mémoire pour la session suivante. Il ne peut jamais rien supprimer, lancer une impression ni accéder au réseau.",
      },
    },
  ],
  en: {
    name: "Iris",
    description:
      "A desktop hub for my personal projects: code, electronics, 3D printing and homelab. Every project is a folder of markdown files with a Kanban board, docs and assets, and Claude can reach it over MCP.",
    longDescription:
      "Iris tracks every personal project from idea to done. Its rule is that files are the truth. Each project is a folder of markdown and YAML frontmatter: a project card, one file per task, docs, assets and a BOM for hardware. The SQLite index can be deleted at any time and is rebuilt from the files. Every write, from the window or from MCP, goes through one Rust validator. Writes keep the keys and text they don't own, and a file Iris can't parse is shown with the reason, never overwritten. A per-type onboarding wizard lists every folder, scaffold and GitHub repo it will create, then runs only after a yes. Folders that already exist can be adopted as they are. Version 2.0 gave Iris its own design and made it the place I check first: a home page with the current project and a log of what happened, a journal per project, Windows notifications, and a backup I can restore a single file from. It also follows each type of project: GitHub builds and releases for code, filament spools and the printer for 3D prints, parts lists for electronics, and the health of homelab machines and containers. Task deadlines go to an ICS file that Helios shows in its calendar.",
    problem:
      "My projects were spread across repos, notes and a board inside Helios, and Claude had no way to know where I'd left off.",
    goal: "One hub where every project is plain files, readable by me, by git and by Claude, and started the right way for its type.",
    highlights: [
      "Files are the truth: markdown + YAML frontmatter, disposable index",
      "Kanban board per project with type-specific columns",
      "Onboarding wizard: scaffold, git, CLAUDE.md and GitHub repo in one run",
      "Home page with the current project, its next step and a log of events",
      "3D printing: model viewer, filament stock, printer status and print log",
      "GitHub builds and releases, homelab health and containers, read-only",
      "MCP server for Claude with per-project context and memory",
      "Backup of the projects folder with single-file restore",
    ],
    timeline: "3 weeks",
  },
  fr: {
    name: "Iris",
    description:
      "Un hub bureau pour mes projets personnels : code, électronique, impression 3D et homelab. Chaque projet est un dossier de fichiers markdown avec un tableau Kanban, des docs et des ressources, accessible à Claude via MCP.",
    longDescription:
      "Iris suit chaque projet personnel de l'idée à la fin. Sa règle : les fichiers font foi. Chaque projet est un dossier de markdown avec frontmatter YAML : une fiche projet, un fichier par tâche, des docs, des ressources et une nomenclature pour le matériel. L'index SQLite peut être supprimé à tout moment et se reconstruit depuis les fichiers. Chaque écriture, depuis la fenêtre ou via MCP, passe par un seul validateur Rust. Les écritures conservent les clés et le texte qui ne leur appartiennent pas, et un fichier illisible est affiché avec la raison, jamais écrasé. Un assistant de création par type liste chaque dossier, scaffold et dépôt GitHub qu'il va créer, puis ne s'exécute qu'après confirmation. Les dossiers existants peuvent être adoptés tels quels. La version 2.0 a donné à Iris son propre design et en a fait l'endroit que je consulte en premier : une page d'accueil avec le projet en cours et un journal des événements, un journal par projet, des notifications Windows et une sauvegarde d'où je peux restaurer un seul fichier. Elle suit aussi chaque type de projet : builds et versions GitHub pour le code, bobines de filament et imprimante pour l'impression 3D, nomenclatures pour l'électronique, et état des machines et conteneurs du homelab. Les échéances des tâches vont dans un fichier ICS que Helios affiche dans son calendrier.",
    problem:
      "Mes projets étaient éparpillés entre des dépôts, des notes et un tableau dans Helios, et Claude n'avait aucun moyen de savoir où j'en étais.",
    goal: "Un seul hub où chaque projet est fait de simples fichiers, lisibles par moi, par git et par Claude, et démarré correctement selon son type.",
    highlights: [
      "Les fichiers font foi : markdown + frontmatter YAML, index jetable",
      "Un tableau Kanban par projet, avec des colonnes selon le type",
      "Assistant de création : scaffold, git, CLAUDE.md et dépôt GitHub en une fois",
      "Page d'accueil avec le projet en cours, sa prochaine étape et un journal des événements",
      "Impression 3D : visionneuse de modèles, stock de filament, état de l'imprimante et journal d'impression",
      "Builds et versions GitHub, état du homelab et des conteneurs, en lecture seule",
      "Serveur MCP pour Claude, avec contexte et mémoire par projet",
      "Sauvegarde du dossier des projets, avec restauration fichier par fichier",
    ],
    timeline: "3 semaines",
  },
};
