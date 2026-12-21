import type { CSSProperties, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

const K = ({ children }: { children: ReactNode }) => <span className="tk-key">{children}</span>;
const V = ({ children }: { children: ReactNode }) => <span className="tk-var">{children}</span>;
const T = ({ children }: { children: ReactNode }) => <span className="tk-type">{children}</span>;
const P = ({ children }: { children: ReactNode }) => <span className="tk-prop">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="tk-str">"{children}"</span>;
const B = ({ children }: { children: ReactNode }) => <span className="tk-bool">{children}</span>;
const U = ({ children }: { children: ReactNode }) => <span className="tk-punc">{children}</span>;
const C = ({ children }: { children: ReactNode }) => <span className="tk-com">{children}</span>;

const list = (items: string[]) =>
  items.map((item, i) => (
    <span key={item}>
      <S>{item}</S>
      {i < items.length - 1 && <U>, </U>}
    </span>
  ));

const lines: ReactNode[] = [
  <C key="c">{"// developer.ts"}</C>,
  <>
    <K>const</K> <V>developer</V>
    <U>: </U>
    <T>Developer</T> <U>= {"{"}</U>
  </>,
  <>
    {"  "}
    <P>name</P>
    <U>: </U>
    <S>Revaz Gelashvili</S>
    <U>,</U>
  </>,
  <>
    {"  "}
    <P>role</P>
    <U>: </U>
    <S>Junior+ Full-Stack Developer</S>
    <U>,</U>
  </>,
  <>
    {"  "}
    <P>stack</P>
    <U>: [</U>
    {list(["React", "TypeScript", "Tailwind CSS", "SCSS", "Vite"])}
    <U>],</U>
  </>,
  <>
    {"  "}
    <P>background</P>
    <U>: </U>
    <S>Business Administration</S>
    <U>,</U>
  </>,
  <>
    {"  "}
    <P>learning</P>
    <U>: [</U>
    {list(["Node.js", "Express.js", "WebRTC"])}
    <U>],</U>
  </>,
  <>
    {"  "}
    <P>openToWork</P>
    <U>: </U>
    <B>true</B>
    <U>,</U>
  </>,
  <U key="end">{"};"}</U>,
];

/** Editor-style card with a TypeScript snippet that "types" itself in line by line. */
export function CodeWindow({ className }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div
      ref={ref}
      className={cn(
        "code-window theme-dark glass overflow-hidden rounded-2xl bg-[#0d0a18]/80 text-left shadow-[0_20px_60px_-20px_rgba(161,53,255,0.35)]",
        inView && "is-visible",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-white/40">developer.ts</span>
      </div>
      <pre className="p-4 text-[0.78rem] leading-relaxed sm:p-5 sm:text-sm">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="code-line flex" style={{ "--i": i } as CSSProperties}>
              <span className="mr-4 w-4 shrink-0 text-right text-white/20 select-none">
                {i + 1}
              </span>
              {/* Wraps on narrow screens; continuation lines keep the indent. */}
              <span className="min-w-0 flex-1 whitespace-pre-wrap">
                {line}
                {i === lines.length - 1 && (
                  <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-lavender" />
                )}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
