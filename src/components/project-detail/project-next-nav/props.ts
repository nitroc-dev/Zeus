import type { Project, ProjectsTranslator } from "@/types";

export interface ProjectNextNavProps {
  next: Project | null;
  t: ProjectsTranslator;
}
