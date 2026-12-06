import type { Locale } from "@/types";

/** The type `localize()` returns: every `{ en, fr }` pair merged into its parent. */
export type Resolved<T> = T extends readonly (infer U)[]
  ? Resolved<U>[]
  : T extends { en: infer Text; fr: unknown }
    ? Resolved<Omit<T, "en" | "fr">> & Text
    : T extends object
      ? { [K in keyof T]: Resolved<T[K]> }
      : T;

export function toLocale(locale: string): Locale {
  return locale === "fr" ? "fr" : "en";
}

/**
 * Flattens a content source for one locale: wherever an object has `en` and
 * `fr` blocks, the chosen block's fields are merged into the object. Works at
 * any depth (project → god, techStack items; uses section → items).
 */
export function localize<T>(value: T, locale: Locale): Resolved<T> {
  if (Array.isArray(value)) {
    return value.map((item) => localize(item, locale)) as Resolved<T>;
  }
  if (value !== null && typeof value === "object") {
    const { en, fr, ...shared } = value as Record<string, unknown>;
    const resolved = Object.fromEntries(
      Object.entries(shared).map(([key, field]) => [
        key,
        localize(field, locale),
      ]),
    );
    const text = locale === "fr" ? fr : en;
    return (
      en && fr ? { ...resolved, ...(text as object) } : resolved
    ) as Resolved<T>;
  }
  return value as Resolved<T>;
}
