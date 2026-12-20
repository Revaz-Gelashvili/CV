import { skills } from "@/data/skills";

/** Endless strip of technologies. The list is rendered twice for a seamless loop. */
export function TechMarquee() {
  const items = [...skills, ...skills];
  return (
    <div className="marquee relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-5">
      <ul className="marquee-track flex w-max animate-marquee gap-12 pr-12">
        {items.map((s, i) => (
          <li
            key={`${s.name}-${i}`}
            aria-hidden={i >= skills.length}
            className="flex items-center gap-3 text-base font-semibold whitespace-nowrap text-white/60 sm:text-lg"
          >
            <img src={s.icon} alt="" className="h-7 w-7 object-contain sm:h-8 sm:w-8" />
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
