import { Fragment, type CSSProperties } from "react";

interface SplitTextProps {
  text: string;
  /** Delay before the first word, ms. */
  delay?: number;
  /** Delay between words, ms. */
  step?: number;
}

/**
 * Splits text into words that rise from behind a mask, one after another.
 * Animates when an ancestor gets `.is-visible` (see Reveal); the readable
 * text is kept intact for assistive tech via `aria-label` on the parent.
 */
export function SplitText({ text, delay = 0, step = 70 }: SplitTextProps) {
  return (
    <span aria-hidden="true">
      {text.split(/\s+/).map((word, i, all) => (
        <Fragment key={`${word}-${i}`}>
          <span className="split-mask">
            <span
              className="split-word"
              style={{ "--wd": `${delay + i * step}ms` } as CSSProperties}
            >
              {word}
            </span>
          </span>
          {i < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
