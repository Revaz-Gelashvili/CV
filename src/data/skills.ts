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
