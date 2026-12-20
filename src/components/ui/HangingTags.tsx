import type { CSSProperties } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

/** Desktop placement: x (% of area), string length (px), horizontal anchor shift (%). */
const SPOTS = [
  { x: 14, len: 28, tx: -50 },
  { x: 47, len: 70, tx: -50 },
  { x: 80, len: 34, tx: -50 },
  { x: 30, len: 150, tx: -50 },
  { x: 63, len: 186, tx: -50 },
  { x: 93, len: 132, tx: -85 },
];

/**
 * Labels hanging on threads from the top edge: they drop in one by one and
 * then sway. On small screens they flow in rows with short threads.
 */
export function HangingTags({ items, className }: { items: string[]; className?: string }) {
  const { ref, inView } = useInView<HTMLUListElement>({ threshold: 0.3 });
  return (
    <ul ref={ref} className={cn("hang-area", inView && "is-visible", className)}>
      {items.map((label, i) => {
        const spot = SPOTS[i % SPOTS.length]!;
        return (
          <li
            key={label}
            className="hang"
            style={
              {
                "--i": i,
                "--x": `${spot.x}%`,
                "--len": `${spot.len}px`,
                "--len-sm": `${30 + (i % 2) * 22}px`,
                "--tx": `${spot.tx}%`,
                "--sway": `${3.6 + (i % 3) * 0.7}s`,
              } as CSSProperties
            }
          >
            <span className="hang-thread" aria-hidden="true" />
            <span className={cn("hang-tag", i === 1 && "hang-tag-accent")}>{label}</span>
          </li>
        );
      })}
    </ul>
  );
}
