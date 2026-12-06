import type { getTranslations } from "next-intl/server";

/** Translator scoped to the `projects` messages namespace. */
export type ProjectsTranslator = Awaited<
  ReturnType<typeof getTranslations<"projects">>
>;

export type Locale = "en" | "fr";

/**
 * Content source shape: fields shared by every locale, plus one block of text
 * per locale. Both blocks have the same type, so a missing French field fails
 * the build. `localize()` in src/lib/localize.ts flattens it for one locale.
 */
export type Localized<Shared, Text> = Shared & { en: Text; fr: Text };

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

// ── Projects ────────────────────────────────────────────────────────────────

interface ProjectGodShared {
  id: GodId;
  greek: string;
}

interface ProjectGodText {
  domain: string;
  why: string;
}

interface TechStackText {
  reason: string;
}

interface ProjectShared {
  id: string;
  god?: Localized<ProjectGodShared, ProjectGodText>;
  year?: string;
  status?: "live" | "in_progress" | "archived";
  role?: string;
  isFeatured: boolean;
  version?: string;
  category?: string;
  websiteUrl?: string;
  repositoryUrl?: string;
  imageUrl?: string;
  tags?: string[];
  techStack?: Localized<{ name: string }, TechStackText>[];
  lighthouse?: LighthouseReport;
}

interface ProjectText {
  name: string;
  description: string;
  longDescription?: string;
  problem?: string;
  goal?: string;
  /** Long-form case study, in Markdown. */
  content?: string;
  highlights?: string[];
  timeline?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export type ProjectSource = Localized<ProjectShared, ProjectText>;

export type ProjectGod = ProjectGodShared & ProjectGodText;
export type TechStackItem = { name: string } & TechStackText;
export type Project = Omit<ProjectShared, "god" | "techStack"> &
  ProjectText & { god?: ProjectGod; techStack?: TechStackItem[] };

// ── About page ──────────────────────────────────────────────────────────────

interface SkillCategoryShared {
  id: string;
  technologies: string[];
}

export type SkillCategorySource = Localized<
  SkillCategoryShared,
  { label: string }
>;
export type SkillCategory = SkillCategoryShared & { label: string };

interface ExperienceShared {
  id: string;
  companyName: string;
  experienceType: "work" | "education" | "internship";
  /** ISO date. */
  startDate: string;
  /** ISO date; absent while ongoing. */
  endDate?: string;
  websiteUrl?: string;
}

interface ExperienceText {
  name: string;
  description: string;
  location: string;
}

export type ExperienceSource = Localized<ExperienceShared, ExperienceText>;
export type Experience = ExperienceShared & ExperienceText;

// ── Uses page ───────────────────────────────────────────────────────────────

export interface UseItem {
  /** Product name; translated only where it is a description. */
  name: string;
  sub: string;
  why: string;
}

export type UseSectionSource = Localized<
  { id: string; items: Localized<object, UseItem>[] },
  { title: string }
>;
export type UseSection = { id: string; title: string; items: UseItem[] };
