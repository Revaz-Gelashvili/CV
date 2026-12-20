import "./Projects.scss";
import useReveal from "../../hooks/useReveal";

export default function ProjectCard({ name, description, url, web }) {
  const [ref, visible] = useReveal();
  return (
    <li ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
      <a
        href={web}
        target="_blank"
        rel="noopener noreferrer"
        className="card group flex h-full flex-col"
      >
        <div className="card-image">
          <img src={url} alt="" loading="lazy" decoding="async" />
        </div>
        <h3 className="mt-5 flex items-center gap-2 text-2xl font-bold text-white lg:text-[1.75rem]">
          {name}
          <span
            aria-hidden="true"
            className="card-arrow text-lavender opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
          >
            ↗
          </span>
        </h3>
        <p className="mt-3 text-base font-medium text-neutral-400 sm:text-lg">
          {description}
        </p>
      </a>
    </li>
  );
}
