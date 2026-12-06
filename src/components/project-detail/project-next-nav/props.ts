import type { Project, ProjectsTranslator } from "@/types";
import type { createTranslator } from "@/utils/translate";

export interface ProjectNextNavProps {
  nextRaw: Project | null;
  tr: ReturnType<typeof createTranslator>;
  t: ProjectsTranslator;
}
