export const SECTION_IDS = ["projects", "skills", "about", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export interface NavLink {
  id: SectionId;
  label: "header.link1" | "header.link2" | "header.link3" | "header.link4";
}

/** Order matches the order of sections on the page. */
export const navLinks: readonly NavLink[] = [
  { id: "projects", label: "header.link2" },
  { id: "skills", label: "header.link1" },
  { id: "about", label: "header.link4" },
  { id: "contact", label: "header.link3" },
];
