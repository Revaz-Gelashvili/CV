import { cn } from "@/lib/cn";

/** "RG" logo mark: gradient tile with a soft inner highlight. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "monogram theme-dark relative grid shrink-0 place-items-center overflow-hidden rounded-full font-mono font-bold text-white",
        className,
      )}
    >
      RG
    </span>
  );
}
