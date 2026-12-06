import type { ProjectSource } from "@/types";

export const selene: ProjectSource = {
  id: "selene",
  god: {
    id: "selene",
    greek: "Σελήνη",
    en: {
      domain: "Titan of the moon, sister of Helios",
      why: "Selene was split out of Helios to watch the homelab, the servers that keep running after the day is over. Helios has the day, his sister Selene has the night.",
    },
    fr: {
      domain: "Titanide de la lune, sœur d'Hélios",
      why: "Selene est née d'Hélios pour surveiller le homelab, les serveurs qui tournent encore une fois la journée finie. Hélios a le jour, sa sœur Séléné a la nuit.",
    },
  },
  year: "2026",
  status: "in_progress",
  role: "Solo",
  isFeatured: true,
  version: "v0.1",
  category: "tool",
  tags: ["Tauri 2", "Rust", "React 19", "TypeScript"],
  en: {
    name: "Selene",
    description:
      "A native homelab dashboard split out of Helios: servers, services, containers and network on one page. Work in progress.",
    longDescription:
      "Selene is the homelab counterpart to Helios: a Tauri desktop app that pulls the status of servers, services, containers, network and certificates into a single overview. It's under active development, so details are coming later.",
    problem: "Homelab status was spread across a dozen separate admin UIs.",
    goal: 'One native window that answers "is everything OK?" at a glance.',
    timeline: "Ongoing",
  },
  fr: {
    name: "Selene",
    description:
      "Un tableau de bord homelab natif issu de Helios : serveurs, services, conteneurs et réseau sur une seule page. En cours de développement.",
    longDescription:
      "Selene est le pendant homelab de Helios : une application desktop Tauri qui rassemble l'état des serveurs, services, conteneurs, du réseau et des certificats dans une seule vue d'ensemble. Elle est en développement actif, les détails arriveront plus tard.",
    problem:
      "L'état du homelab était éparpillé dans une dizaine d'interfaces d'administration.",
    goal: "Une seule fenêtre native qui répond à « tout va bien ? » d'un coup d'œil.",
    timeline: "En cours",
  },
};
