import type { ProjectSource } from "@/types";

export const helios: ProjectSource = {
  id: "helios",
  god: {
    id: "helios",
    greek: "Ἥλιος",
    en: {
      domain:
        "Titan of the sun, who crosses the sky every day and sees everything below",
      why: "Helios is the app that runs my day: tasks, habits, calendar, finances and life admin in one window. It takes the name of the god who carries the sun across the sky from morning to evening.",
    },
    fr: {
      domain:
        "Titan du soleil, qui traverse le ciel chaque jour et voit tout ce qui se passe en dessous",
      why: "Helios est l'application qui organise ma journée : tâches, habitudes, agenda, finances et administratif dans une seule fenêtre. Elle porte le nom du dieu qui mène le soleil à travers le ciel, du matin au soir.",
    },
  },
  year: "2026",
  status: "live",
  role: "Solo",
  isFeatured: true,
  version: "v1.3",
  category: "tool",
  tags: ["Tauri 2", "Rust", "React 19", "SQLite", "MCP"],
  techStack: [
    {
      name: "Tauri 2",
      en: {
        reason:
          "A Windows-only daily app has no use for a bundled Chromium. Tauri ships a small binary on the system WebView, with a Rust core for the tray, the global hotkey, notifications and the keychain.",
      },
      fr: {
        reason:
          "Une app quotidienne uniquement Windows n'a pas besoin d'un Chromium embarqué. Tauri livre un petit binaire sur le WebView du système, avec un cœur Rust pour la zone de notification, le raccourci global, les notifications et le trousseau.",
      },
    },
    {
      name: "Rust",
      en: {
        reason:
          "Calendars, Strava OAuth and secrets stay in Rust: work event titles and passwords never reach the webview. Recurrence expansion, streaks and finance dates are plain Rust modules with their own tests.",
      },
      fr: {
        reason:
          "Calendriers, OAuth Strava et secrets restent en Rust : les titres des réunions de travail et les mots de passe n'atteignent jamais le webview. L'expansion des récurrences, les séries et les dates de finances sont de simples modules Rust, testés.",
      },
    },
    {
      name: "SQLite",
      en: {
        reason:
          "No sync, no server: one file on the PC, with a daily backup. WAL mode lets the MCP server read and write beside the running app safely.",
      },
      fr: {
        reason:
          "Pas de synchro, pas de serveur : un seul fichier sur le PC, avec une sauvegarde quotidienne. Le mode WAL permet au serveur MCP de lire et d'écrire à côté de l'app en cours d'exécution, sans risque.",
      },
    },
    {
      name: "MCP",
      en: {
        reason:
          "A small stdio binary from the same crate gives Claude my day: today, search, subscriptions, activities, admin dates and a few writes. It runs locally, has no port, never sees secret values, and can only delete tasks.",
      },
      fr: {
        reason:
          "Un petit binaire stdio issu du même crate donne ma journée à Claude : aujourd'hui, recherche, abonnements, activités, échéances administratives, et quelques écritures. Il tourne en local, sans port, ne voit jamais les valeurs secrètes et ne peut supprimer que des tâches.",
      },
    },
  ],
  en: {
    name: "Helios",
    description:
      "My personal day dashboard for Windows, built with Tauri 2, Rust and React. Tasks, habits and routines, a calendar day rail, finances, life admin, Strava and a launcher on the Windows key, on one fixed screen.",
    longDescription:
      "Helios is the app I open every morning. I rebuilt it from scratch in late 2026 after the first version outgrew its use: four platforms, a widget grid, modes, and more features than I ever opened. The new version keeps only what I use every day. It shows today's tasks, habits with streaks, morning and night routines with a reminder, and an hour-by-hour day rail fed by ICS and CalDAV feeds. Work events show as anonymous busy blocks, masked in Rust before the UI ever sees them. Next to those are the weather, the next tram and train, subscriptions, income and savings, and runs and gym sessions from Strava with a chart of the last eight weeks. An Admin page tracks what expires or comes back: documents, car, health, home and birthdays, with numbers such as a passport kept encrypted. Everything due shows on its day in the Week page. A launcher opens on the Windows key for apps, files, clipboard history, quick task capture and Obsidian commands. A local MCP server lets Claude read my day and add tasks.",
    problem:
      "The first Helios grew faster than it was used: four platforms, a phone app, modes and a widget grid, with more surface than I ever opened.",
    goal: "One machine, one screen, only what gets opened every day, with my personal projects moved out to Iris.",
    highlights: [
      "Rebuilt from scratch: one machine, one screen, only daily-use features",
      "Habits with streaks, plus routines with checklists and reminders",
      "Calendar day rail with work events masked in Rust",
      "Launcher on the Windows key with clipboard history",
      "Finances, with savings and renewal alerts, and a Strava sport page",
      "Admin page for expiry dates, check-ups and birthdays, with encrypted details",
      "Local MCP server for Claude",
    ],
    timeline: "2 weeks (rebuild)",
  },
  fr: {
    name: "Helios",
    description:
      "Mon tableau de bord quotidien pour Windows, construit avec Tauri 2, Rust et React. Tâches, habitudes et routines, frise du jour, finances, administratif, Strava et un lanceur sur la touche Windows, sur un seul écran fixe.",
    longDescription:
      "Helios est l'application que j'ouvre chaque matin. Je l'ai reconstruite de zéro fin 2026, après que la première version a dépassé son usage : quatre plateformes, une grille de widgets, des modes, et bien plus de fonctionnalités que je n'en ouvrais. La nouvelle version ne garde que ce que j'utilise chaque jour. Elle affiche les tâches du jour, les habitudes avec leurs séries, les routines du matin et du soir avec un rappel, et une frise horaire alimentée par des flux ICS et CalDAV. Les événements du travail s'affichent comme des créneaux « occupé » anonymes, masqués en Rust avant d'atteindre l'interface. À côté : la météo, le prochain tram et train, les abonnements, revenus et épargne, et les courses et séances de salle depuis Strava avec un graphique des huit dernières semaines. Une page Admin suit ce qui expire ou revient : documents, voiture, santé, maison et anniversaires, avec des numéros comme celui du passeport gardés chiffrés. Chaque échéance s'affiche à sa date dans la page Semaine. Un lanceur s'ouvre avec la touche Windows pour les applications, les fichiers, l'historique du presse-papiers, la saisie rapide de tâches et les commandes Obsidian. Un serveur MCP local permet à Claude de lire ma journée et d'ajouter des tâches.",
    problem:
      "Le premier Helios a grandi plus vite qu'il n'était utilisé : quatre plateformes, une app mobile, des modes et une grille de widgets, bien plus que ce que j'ouvrais.",
    goal: "Une machine, un écran, uniquement ce qui s'ouvre chaque jour, avec les projets personnels déplacés dans Iris.",
    highlights: [
      "Reconstruit de zéro : une machine, un écran, uniquement l'usage quotidien",
      "Habitudes avec séries, et routines avec liste et rappel",
      "Frise du jour avec les événements du travail masqués en Rust",
      "Lanceur sur la touche Windows avec historique du presse-papiers",
      "Finances, avec épargne et alertes de renouvellement, et une page Sport (Strava)",
      "Page Admin pour les expirations, contrôles et anniversaires, avec détails chiffrés",
      "Serveur MCP local pour Claude",
    ],
    timeline: "2 semaines (refonte)",
  },
};
