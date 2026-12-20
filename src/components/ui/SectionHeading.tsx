import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  id: string;
}

export function SectionHeading({ index, eyebrow, title, subtitle, id }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
      <p className="eyebrow mb-4">
        <span className="text-white/40">{index} /</span> {eyebrow}
      </p>
      <h2
        id={id}
        className="text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.05] font-bold tracking-tight text-white"
      >
        {title}
      </h2>
      {subtitle && <p className="mt-5 text-base text-neutral-400 sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
