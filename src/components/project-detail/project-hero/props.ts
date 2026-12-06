import type { Project, ProjectsTranslator } from "@/types";

export interface ProjectHeroProps {
  project: Project;
  name: string;
  description: string;
  statusColor: string | null;
  statusLabel: string | null;
  locale: string;
  t: ProjectsTranslator;
}
