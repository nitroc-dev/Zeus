import type { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

/** Translator scoped to the `projects` messages namespace. */
export type ProjectsTranslator = Awaited<
  ReturnType<typeof getTranslations<"projects">>
>;

export interface TechStackItem {
  name: string;
  reasonEn: string;
  reasonFr: string;
}

export interface LighthouseRun {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  /** Lab metrics: seconds for FCP/LCP/SI, milliseconds for TBT, unitless CLS. */
  fcp: number;
  lcp: number;
  tbt: number;
  cls: number;
  si: number;
}

export interface LighthouseReport {
  /** ISO date the run was captured. */
  date: string;
  version: string;
  reportUrl: string;
  mobile: LighthouseRun;
  desktop: LighthouseRun;
}

export type GodId = "zeus" | "helios" | "selene" | "iris";

export interface ProjectGod {
  id: GodId;
  greek: string;
  domainEn: string;
  domainFr: string;
  whyEn: string;
  whyFr: string;
}

export interface Project {
  id: string;
  nameEn: string;
  nameFr: string;
  descriptionEn: string;
  descriptionFr: string;
  longDescriptionEn?: string;
  longDescriptionFr?: string;
  problemEn?: string;
  problemFr?: string;
  goalEn?: string;
  goalFr?: string;
  contentEn?: string;
  contentFr?: string;
  imageUrl?: string;
  god?: ProjectGod;
  repositoryUrl?: string;
  websiteUrl?: string;
  tags?: string[];
  techStack?: TechStackItem[];
  highlights?: string[];
  highlightsFr?: string[];
  year?: string;
  status?: "live" | "in_progress" | "archived";
  role?: string;
  isFeatured: boolean;
  lighthouse?: LighthouseReport;
  timeline?: string;
  timelineFr?: string;
  version?: string;
  category?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface SkillCategoryData {
  id: string;
  icon?: ReactNode;
  labelEn: string;
  labelFr: string;
  technologies: string[];
}

export interface UseItemData {
  name: string;
  /** French name, only where the English one is a description, not a product name. */
  nameFr?: string;
  sub: string;
  subFr: string;
  whyEn: string;
  whyFr: string;
}

export interface UseSectionData {
  id: string;
  titleEn: string;
  titleFr: string;
  items: UseItemData[];
}

export interface ExperienceData {
  id: string;
  nameEn: string;
  nameFr: string;
  companyName: string;
  descriptionEn: string;
  descriptionFr: string;
  startDate: string;
  endDate?: string;
  locationEn: string;
  locationFr: string;
  experienceType: "work" | "education" | "internship";
  websiteUrl?: string;
}
