import type { BrandName } from "./brands";

/** Skills with a note under `skills.items.*` in the locale files. */
export type SkillId = Extract<
  BrandName,
  "html5" | "css3" | "javascript" | "typescript" | "react" | "bootstrap" | "tailwind" | "sass"
>;

export interface Skill {
  name: string;
  icon: SkillId;
  /** Shorter label for the small tiles on phones. */
  short?: string;
  /** Self-assessed level, 0–100. */
  level: number;
}

export const skills: readonly Skill[] = [
  { name: "HTML5", icon: "html5", level: 95 },
  { name: "CSS3", icon: "css3", level: 90 },
  { name: "JavaScript", icon: "javascript", level: 80 },
  { name: "TypeScript", icon: "typescript", level: 80 },
  { name: "React", icon: "react", level: 85 },
  { name: "Bootstrap 5", icon: "bootstrap", level: 85 },
  { name: "Tailwind CSS", short: "Tailwind", icon: "tailwind", level: 80 },
  { name: "Sass", icon: "sass", level: 75 },
];

export interface Tool {
  name: string;
  icon: BrandName;
  /** Listed in the CV as "actively learning & implementing in projects". */
  learning?: boolean;
}

/** Tooling and back-end from the CV ("Back-End & Tools", "UI/UX & Components"). */
export const tools: readonly Tool[] = [
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Vite", icon: "vite" },
  { name: "Vercel", icon: "vercel" },
  { name: "Postman", icon: "postman" },
  { name: "Figma", icon: "figma" },
  { name: "Firebase", icon: "firebase", learning: true },
  { name: "Node.js", icon: "nodejs", learning: true },
  { name: "Express.js", icon: "express", learning: true },
  { name: "WebRTC", icon: "webrtc", learning: true },
];
