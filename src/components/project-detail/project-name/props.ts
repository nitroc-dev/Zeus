import type { ProjectGod, ProjectsTranslator } from "@/types";

export interface ProjectNameProps {
  god: ProjectGod;
  name: string;
  locale: string;
  t: ProjectsTranslator;
}
