import { socials } from "@/data/profile";
import { cn } from "@/lib/cn";

interface SocialLinksProps {
  className?: string;
  size?: "sm" | "md";
}

export function SocialLinks({ className, size = "md" }: SocialLinksProps) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socials.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
            title={s.name}
            className={cn(
              "inline-flex items-center justify-center rounded-xl transition-transform duration-300 hover:-translate-y-1 hover:scale-105",
              size === "md" ? "h-12 w-12" : "h-11 w-11",
            )}
          >
            <img src={s.icon} alt="" className="h-full w-full" width="48" height="48" />
          </a>
        </li>
      ))}
    </ul>
  );
}
