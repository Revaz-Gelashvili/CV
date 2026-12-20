import type { CSSProperties } from "react";
import { socials } from "@/data/profile";
import { cn } from "@/lib/cn";
import { BrandIcon } from "./BrandIcon";
import { brandColor } from "@/data/brands";

interface SocialLinksProps {
  className?: string;
  size?: "sm" | "md";
}

/** Glass icon tiles; each lights up in its brand colour on hover/focus. */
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
            style={{ "--brand": brandColor(s.icon) } as CSSProperties}
            className={cn(
              "brand-tile inline-flex items-center justify-center rounded-xl",
              size === "md" ? "h-12 w-12" : "h-11 w-11",
            )}
          >
            <BrandIcon
              name={s.icon}
              className={size === "md" ? "h-5 w-5" : "h-[1.1rem] w-[1.1rem]"}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
