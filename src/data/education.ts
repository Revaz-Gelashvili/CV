/** Keys under `education.items.*` in the locale files, newest first (from the CV). */
export const education = [
  { id: "tsu", from: 2025, kind: "degree" },
  { id: "gtu", from: 2024, to: 2025, kind: "degree" },
  { id: "geolab", kind: "course" },
  { id: "mziuri", kind: "course" },
] as const satisfies readonly {
  id: string;
  from?: number;
  /** Omitted with `from` set = ongoing. */
  to?: number;
  kind: "degree" | "course";
}[];

export type EducationId = (typeof education)[number]["id"];

/** Keys under `education.soft.*`: the CV's "Management & Soft Skills". */
export const softSkills = [
  "pm",
  "strategy",
  "leadership",
  "communication",
  "analysis",
  "time",
] as const;

/** Keys under `about.languages.*` with a 0–1 proficiency for the meter. */
export const spokenLanguages = [
  { id: "ka", level: 1 },
  { id: "ru", level: 1 },
  { id: "en", level: 0.6 },
] as const;
