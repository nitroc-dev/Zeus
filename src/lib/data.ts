import { experiences } from "@/content/experiences";
import { projects } from "@/content/projects";
import { skillCategories } from "@/content/skills";
import { usesSections } from "@/content/uses";
import type { Experience, Project, SkillCategory, UseSection } from "@/types";
import { localize, toLocale } from "./localize";

// Content getters: each returns the data already resolved for `locale`.

export async function getProjects(locale: string): Promise<Project[]> {
  return localize(projects, toLocale(locale));
}

export async function getProject(
  id: string,
  locale: string,
): Promise<Project | null> {
  const project = projects.find((p) => p.id === id);
  return project ? localize(project, toLocale(locale)) : null;
}

export async function getProjectIds(): Promise<string[]> {
  return projects.map((p) => p.id);
}

export async function getSkills(locale: string): Promise<SkillCategory[]> {
  return localize(skillCategories, toLocale(locale));
}

export async function getExperiences(locale: string): Promise<Experience[]> {
  return localize(experiences, toLocale(locale));
}

export async function getUses(locale: string): Promise<UseSection[]> {
  return localize(usesSections, toLocale(locale));
}
