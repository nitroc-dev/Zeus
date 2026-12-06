import type { LighthouseReport, ProjectsTranslator } from "@/types";

export interface LighthouseResultsProps {
  report: LighthouseReport;
  locale: string;
  t: ProjectsTranslator;
}
