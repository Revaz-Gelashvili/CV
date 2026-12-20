import FinalProject from "@/assets/images/final-project.webp";
import FindFilm from "@/assets/images/find-film.webp";
import Currency from "@/assets/images/currency-exchange.webp";
import WeatherApp from "@/assets/images/weather-app.webp";
import Saubari from "@/assets/images/saubarige.webp";
import Wishlist from "@/assets/images/wishlist.webp";
import Nestia from "@/assets/images/nestia.webp";

/** Keys under `projects.*` in the locale files. */
export type ProjectId =
  | "realEstateWebsite"
  | "wishlist"
  | "currency"
  | "find-film"
  | "weatherapp"
  | "saubari"
  | "final-project";

export interface Project {
  id: ProjectId;
  image: string;
  live: string;
  repo?: string;
  /** Only technologies confirmed by the project's repository. */
  tags: readonly string[];
  featured?: boolean;
}

const gh = (repo: string) => `https://github.com/Revaz-Gelashvili/${repo}`;

export const projects: readonly Project[] = [
  {
    id: "realEstateWebsite",
    image: Nestia,
    live: "https://nestia-eta.vercel.app",
    tags: [],
    featured: true,
  },
  {
    id: "wishlist",
    image: Wishlist,
    live: "https://netflix-app-delta-green.vercel.app/",
    repo: gh("NetflixApp"),
    tags: ["React", "Firebase", "Tailwind CSS"],
  },
  {
    id: "currency",
    image: Currency,
    live: "https://revaz-gelashvili.github.io/react-lecture-2/",
    repo: gh("react-lecture-2"),
    tags: ["React", "Tailwind CSS", "Ant Design"],
  },
  {
    id: "find-film",
    image: FindFilm,
    live: "https://revaz-gelashvili.github.io/Middle-Project/",
    repo: gh("Middle-Project"),
    tags: ["TypeScript", "SCSS", "REST API"],
  },
  {
    id: "weatherapp",
    image: WeatherApp,
    live: "https://revaz-gelashvili.github.io/YourWeather/",
    repo: gh("YourWeather"),
    tags: ["JavaScript", "SCSS", "REST API"],
  },
  {
    id: "saubari",
    image: Saubari,
    live: "https://www.saubari.ge/",
    tags: [],
  },
  {
    id: "final-project",
    image: FinalProject,
    live: "https://revaz-gelashvili.github.io/final-project/gravity-9.html",
    repo: gh("final-project"),
    tags: ["HTML", "SCSS"],
  },
];
