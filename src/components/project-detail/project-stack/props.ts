import type { ProjectsTranslator, TechStackItem } from "@/types";

export interface ProjectStackProps {
  stackItems: TechStackItem[];
  locale: string;
  t: ProjectsTranslator;
}
