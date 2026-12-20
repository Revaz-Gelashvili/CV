import HTML5 from "@/assets/tech/html5.webp";
import CSS3 from "@/assets/tech/css3.webp";
import JavaScript from "@/assets/tech/javascript.webp";
import TypeScript from "@/assets/tech/typescript.webp";
import ReactLogo from "@/assets/tech/react.webp";
import Tailwind from "@/assets/tech/tailwind.webp";
import Sass from "@/assets/tech/sass.webp";
import Bootstrap from "@/assets/tech/bootstrap.webp";

export interface Skill {
  name: string;
  icon: string;
  /** Self-assessed level, 0–100. */
  level: number;
}

export const skills: readonly Skill[] = [
  { name: "HTML5", icon: HTML5, level: 90 },
  { name: "CSS3", icon: CSS3, level: 80 },
  { name: "JavaScript", icon: JavaScript, level: 60 },
  { name: "TypeScript", icon: TypeScript, level: 70 },
  { name: "React", icon: ReactLogo, level: 60 },
  { name: "Bootstrap 5", icon: Bootstrap, level: 80 },
  { name: "Tailwind CSS", icon: Tailwind, level: 20 },
  { name: "Sass", icon: Sass, level: 10 },
];
