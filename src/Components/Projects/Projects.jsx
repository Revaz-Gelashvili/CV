import "./Projects.scss";
import ProjectCard from "./ProjectCard";
import { useTranslation } from "react-i18next";
import FinalProject from "../../assets/Images/final-project.png";
import FindFilm from "../../assets/Images/find-film.png";
import Currency from "../../assets/Images/currency-exchange.png";
import WeatherApp from "../../assets/Images/weatherApp.png";
import SaubariGE from "../../assets/Images/saubarige.png";
import Wishlist from "../../assets/Images/wishlist.jpg";
import Nestia from "../../assets/Images/nestia.png";

const projects = [
  {
    key: "final-project",
    image: FinalProject,
    web: "https://revaz-gelashvili.github.io/final-project/gravity-9.html",
  },
  {
    key: "find-film",
    image: FindFilm,
    web: "https://revaz-gelashvili.github.io/Middle-Project/",
  },
  {
    key: "currency",
    image: Currency,
    web: "https://revaz-gelashvili.github.io/react-lecture-2/",
  },
  {
    key: "weatherapp",
    image: WeatherApp,
    web: "https://revaz-gelashvili.github.io/YourWeather/",
  },
  {
    key: "realEstateWebsite",
    image: Nestia,
    web: "https://nestia-eta.vercel.app",
  },
  { key: "saubari", image: SaubariGE, web: "https://www.saubari.ge/" },
  {
    key: "wishlist",
    image: Wishlist,
    web: "https://netflix-app-delta-green.vercel.app/",
  },
];

export default function Projects() {
  const { t } = useTranslation();
  return (
    <section className="projects py-20 md:py-28" id="projects">
      <div className="container-cv">
        <h2 className="section-title">{t("projects.title")}</h2>
        <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-16 xl:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard
              key={p.key}
              name={t(`projects.${p.key}.title`)}
              description={t(`projects.${p.key}.description`)}
              url={p.image}
              web={p.web}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
