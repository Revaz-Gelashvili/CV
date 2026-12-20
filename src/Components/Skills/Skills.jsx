import "./Skills.scss";
import { useTranslation } from "react-i18next";
import GradientBar from "./GradientBar";
import useReveal from "../../hooks/useReveal";
import HTML5 from "../../assets/svg/html5.svg";
import CSS3 from "../../assets/svg/css3.svg";
import JS from "../../assets/svg/js.svg";
import Bootstrap5 from "../../assets/svg/bt5.svg";
import ReactLogo from "../../assets/svg/react.svg";
import Sass from "../../assets/svg/sass.svg";
import Tailwind from "../../assets/svg/tailwind.svg";
import TypeScript from "../../assets/svg/ts.svg";

// Two columns; on desktop the right column is mirrored, as in the original layout.
const columns = [
  [
    { name: "HTML5", value: 90, icon: HTML5 },
    { name: "CSS3", value: 80, icon: CSS3 },
    { name: "JavaScript", value: 60, icon: JS },
    { name: "Bootstrap 5", value: 80, icon: Bootstrap5 },
  ],
  [
    { name: "React", value: 60, icon: ReactLogo },
    { name: "Sass", value: 10, icon: Sass },
    { name: "Tailwind CSS", value: 20, icon: Tailwind },
    { name: "TypeScript", value: 70, icon: TypeScript },
  ],
];

export default function Skills() {
  const { t } = useTranslation();
  const [ref, visible] = useReveal({ threshold: 0.2 });

  return (
    <section className="skills py-20 md:py-28" id="skills">
      <div className="container-cv">
        <h2 className="section-title">{t("skills.title")}</h2>
        <div
          ref={ref}
          className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 sm:gap-x-10 md:mt-16 lg:gap-x-20 lg:gap-y-10"
        >
          {columns.map((col, i) => (
            <div key={i} className="flex flex-col gap-8 lg:gap-10">
              {col.map((s) => (
                <GradientBar
                  key={s.name}
                  value={s.value}
                  alt={s.name}
                  url={s.icon}
                  mirrored={i === 1}
                  animate={visible}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
