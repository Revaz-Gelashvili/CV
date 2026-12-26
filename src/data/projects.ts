/** Keys under `projects.*` in the locale files. */
export type ProjectId =
  | "realEstateWebsite"
  | "bookvica"
  | "wishlist"
  | "currency"
  | "find-film"
  | "weatherapp"
  | "saubari"
  | "final-project";

/** Which illustration the card cover draws (see ProjectCover). */
export type CoverKind =
  "estate" | "books" | "voice" | "movies" | "currency" | "search" | "weather" | "orbit";

export interface Project {
  id: ProjectId;
  cover: CoverKind;
  live: string;
  repo?: string;
  /** Technologies confirmed by the project's repository or the CV. */
  tags: readonly string[];
  featured?: boolean;
  /** Full-width card with the cover beside the text on large screens. */
  wide?: boolean;
}

const gh = (repo: string) => `https://github.com/Revaz-Gelashvili/${repo}`;

export const projects: readonly Project[] = [
  {
    id: "realEstateWebsite",
    cover: "estate",
    live: "https://www.nestia.ge",
    tags: [],
    featured: true,
  },
  {
    id: "bookvica",
    cover: "books",
    live: "https://bookvica.ge",
    tags: [],
    wide: true,
  },
  {
    id: "saubari",
    cover: "voice",
    live: "https://www.saubari.ge/",
    tags: ["React", "Express.js", "WebRTC", "Tailwind CSS"],
  },
  {
    id: "wishlist",
    cover: "movies",
    live: "https://netflix-app-delta-green.vercel.app/",
    repo: gh("NetflixApp"),
    tags: ["React", "Firebase", "REST API", "Tailwind CSS"],
  },
  {
    id: "currency",
    cover: "currency",
    live: "https://revaz-gelashvili.github.io/react-lecture-2/",
    repo: gh("react-lecture-2"),
    tags: ["React", "Tailwind CSS", "Ant Design"],
  },
  {
    id: "find-film",
    cover: "search",
    live: "https://revaz-gelashvili.github.io/Middle-Project/",
    repo: gh("Middle-Project"),
    tags: ["TypeScript", "SCSS", "REST API"],
  },
  {
    id: "weatherapp",
    cover: "weather",
    live: "https://revaz-gelashvili.github.io/YourWeather/",
    repo: gh("YourWeather"),
    tags: ["JavaScript", "SCSS", "REST API"],
  },
  {
    id: "final-project",
    cover: "orbit",
    live: "https://revaz-gelashvili.github.io/final-project/gravity-9.html",
    repo: gh("final-project"),
    tags: ["HTML", "SCSS"],
  },
];
