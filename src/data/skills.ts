import type { BrandName } from "./brands";

export interface Skill {
  name: string;
  icon: BrandName;
  /** Self-assessed level, 0–100. */
  level: number;
}

export const skills: readonly Skill[] = [
  { name: "HTML5", icon: "html5", level: 90 },
  { name: "CSS3", icon: "css3", level: 80 },
  { name: "JavaScript", icon: "javascript", level: 60 },
  { name: "TypeScript", icon: "typescript", level: 70 },
  { name: "React", icon: "react", level: 60 },
  { name: "Bootstrap 5", icon: "bootstrap", level: 80 },
  { name: "Tailwind CSS", icon: "tailwind", level: 20 },
  { name: "Sass", icon: "sass", level: 10 },
];
