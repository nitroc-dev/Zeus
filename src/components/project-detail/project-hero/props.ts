import type { Project, ProjectsTranslator } from "@/types";

export interface ProjectHeroProps {
  project: Project;
  statusColor: string | null;
  statusLabel: string | null;
  t: ProjectsTranslator;
}
