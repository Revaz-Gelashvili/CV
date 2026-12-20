import { skills, tools } from "@/data/skills";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";

/** Endless strip of technologies. The list is rendered twice for a seamless loop. */
export function TechMarquee() {
  const ref = usePauseOffscreen();
  const all = [...skills, ...tools];
  const items = [...all, ...all];
  return (
    <div
      ref={ref}
      className="marquee relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-5"
    >
      <ul className="marquee-track flex w-max animate-marquee gap-12 pr-12">
        {items.map((s, i) => (
          <li
            key={`${s.name}-${i}`}
            aria-hidden={i >= all.length}
            className="flex items-center gap-3 text-base font-semibold whitespace-nowrap text-white/60 sm:text-lg"
          >
            <BrandIcon name={s.icon} colored className="h-6 w-6 sm:h-7 sm:w-7" />
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
