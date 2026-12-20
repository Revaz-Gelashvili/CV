import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { brandColor, type BrandName } from "@/data/brands";
import { getBasename } from "@/lib/basename";
import { cn } from "@/lib/cn";
import { useScrollLock } from "@/hooks/useScrollLock";
import { BrandIcon } from "./BrandIcon";
import { Monogram } from "./Monogram";
import { CheckIcon, CloseIcon, CopyIcon, LinkIcon, MailIcon, MoreIcon, ShareIcon } from "./Icons";

type Phase = "closed" | "open" | "closing";

/** Address of the CV itself (domain root, or /CV/ on GitHub Pages). */
function siteUrl(): string {
  const base = getBasename(window.location.pathname);
  return `${window.location.origin}${base === "/" ? "/" : `${base}/`}`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers / insecure contexts.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

interface Target {
  key: string;
  label: string;
  href: string;
  brand?: BrandName;
  /** Hover colour on the light theme when the brand colour is white. */
  ink?: string;
  /** Only where the app is likely installed (touch devices). */
  touchOnly?: boolean;
}

function targets(url: string, text: string, subject: string, email: string): Target[] {
  const u = encodeURIComponent(url);
  const tx = encodeURIComponent(text);
  return [
    {
      key: "telegram",
      label: "Telegram",
      brand: "telegram",
      href: `https://t.me/share/url?url=${u}&text=${tx}`,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      brand: "whatsapp",
      href: `https://wa.me/?text=${tx}%20${u}`,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      brand: "linkedin",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    },
    {
      key: "x",
      label: "X",
      brand: "x",
      ink: "#11122b",
      href: `https://twitter.com/intent/tweet?url=${u}&text=${tx}`,
    },
    {
      key: "facebook",
      label: "Facebook",
      brand: "facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    {
      key: "viber",
      label: "Viber",
      brand: "viber",
      href: `viber://forward?text=${tx}%20${u}`,
      touchOnly: true,
    },
    {
      key: "email",
      label: email,
      href: `mailto:?subject=${encodeURIComponent(subject)}&body=${tx}%20${u}`,
    },
  ];
}

/** QR code of the link, drawn as one SVG path (library loaded on demand). */
function QrCode({ value }: { value: string }) {
  const [path, setPath] = useState<{ d: string; size: number } | null>(null);
  useEffect(() => {
    let alive = true;
    void import("qrcode-generator").then(({ default: qrcode }) => {
      const qr = qrcode(0, "M");
      qr.addData(value);
      qr.make();
      const n = qr.getModuleCount();
      let d = "";
      for (let r = 0; r < n; r++)
        for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
      if (alive) setPath({ d, size: n });
    });
    return () => {
      alive = false;
    };
  }, [value]);

  return (
    <div className="share-qr grid h-24 w-24 shrink-0 place-items-center rounded-xl bg-white p-2">
      {path && (
        <svg viewBox={`0 0 ${path.size} ${path.size}`} className="h-full w-full" aria-hidden="true">
          <path d={path.d} fill="#0b0b18" shapeRendering="crispEdges" />
        </svg>
      )}
    </div>
  );
}

/**
 * Header share button. Opens a panel (popover on desktop, bottom sheet on
 * phones) with the CV link to copy, share targets and a QR code.
 */
export function ShareMenu() {
  const { t } = useTranslation();
  const [phase, setPhase] = useState<Phase>("closed");
  const [sheet, setSheet] = useState(false);
  const [pos, setPos] = useState<{ top: number; right: number }>({ top: 0, right: 0 });
  const [copied, setCopied] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [url, setUrl] = useState("");
  const [canNative, setCanNative] = useState(false);
  const [touch, setTouch] = useState(false);

  const open = phase !== "closed";
  useScrollLock(open && sheet);

  const place = useCallback(() => {
    const r = buttonRef.current?.getBoundingClientRect();
    if (!r) return;
    // Below the header bar, aligned with the button's right edge.
    const bar = buttonRef.current?.closest("nav")?.getBoundingClientRect();
    setPos({
      top: (bar?.bottom ?? r.bottom) + 10,
      right: Math.max(12, window.innerWidth - r.right),
    });
  }, []);

  const show = () => {
    setUrl(siteUrl());
    setCanNative(typeof navigator.share === "function");
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    setSheet(window.matchMedia("(max-width: 639px)").matches);
    setCopied(0);
    place();
    setPhase("open");
  };

  const close = useCallback((returnFocus = true) => {
    setPhase((p) => (p === "open" ? "closing" : p));
    if (returnFocus) buttonRef.current?.focus({ preventScroll: true });
  }, []);

  // Finish the exit animation, then unmount.
  useEffect(() => {
    if (phase !== "closing") return;
    const low = document.documentElement.dataset.perf === "low";
    const id = window.setTimeout(() => setPhase("closed"), low ? 0 : 260);
    return () => window.clearTimeout(id);
  }, [phase]);

  useLayoutEffect(() => {
    if (phase === "open") panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
  }, [phase]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll<HTMLElement>("button, a[href]")];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) close(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", place);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", place);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close, place]);

  const onCopy = async () => {
    if (await copyText(url)) setCopied((n) => n + 1);
  };

  const onNative = async () => {
    try {
      await navigator.share({ title: t("share.subject"), text: t("share.text"), url });
    } catch {
      /* dismissed */
    }
  };

  const list = targets(url, t("share.text"), t("share.subject"), t("share.email")).filter(
    (x) => touch || !x.touchOnly,
  );
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const panel = (
    <>
      {sheet && (
        <div
          aria-hidden="true"
          className={cn("share-backdrop fixed inset-0 z-[80]", phase === "closing" && "is-closing")}
          onClick={() => close()}
        />
      )}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal={sheet}
        aria-labelledby="share-title"
        className={cn(
          "share-panel fixed z-[90]",
          sheet ? "is-sheet inset-x-0 bottom-0" : "w-[25rem]",
          phase === "closing" && "is-closing",
        )}
        style={sheet ? undefined : { top: pos.top, right: pos.right }}
      >
        {/* Running light around the edge: a rotating layer under the opaque body */}
        <span aria-hidden="true" className="share-ring" />
        <div className="share-body relative overflow-hidden p-5 sm:p-6">
          <span aria-hidden="true" className="share-grid" />
          <span aria-hidden="true" className="share-scan" />

          {sheet && <span aria-hidden="true" className="share-handle" />}

          <div className="share-stagger relative">
            <div
              className="flex items-start justify-between gap-4"
              style={{ "--d": 0 } as CSSProperties}
            >
              <div>
                <p className="font-mono text-[0.65rem] tracking-[0.25em] text-teal uppercase">
                  {"// share.cv"}
                </p>
                <h2 id="share-title" className="mt-1.5 text-xl font-bold text-white">
                  {t("share.title")}
                </h2>
                <p className="mt-1 text-sm text-white/55">{t("share.subtitle")}</p>
              </div>
              <button
                type="button"
                onClick={() => close()}
                aria-label={t("share.close")}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/30 hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Link card */}
            <div className="share-link mt-5 rounded-2xl p-3" style={{ "--d": 1 } as CSSProperties}>
              <div className="flex items-center gap-3">
                <Monogram className="h-10 w-10 text-xs" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{t("header.name")}</p>
                  <p className="flex items-center gap-1.5 truncate font-mono text-xs text-white/50">
                    <LinkIcon className="h-3 w-3 shrink-0" />
                    <span className="truncate">{host}</span>
                  </p>
                </div>
                <button
                  type="button"
                  data-autofocus
                  onClick={onCopy}
                  aria-label={t("share.copyLabel")}
                  className={cn("share-copy relative shrink-0", copied > 0 && "is-copied")}
                >
                  {/* key restarts the burst on every copy */}
                  <span key={copied} aria-hidden="true" className="share-burst">
                    {copied > 0 &&
                      Array.from({ length: 10 }, (_, i) => (
                        <i key={i} style={{ "--k": i } as CSSProperties} />
                      ))}
                  </span>
                  <span className="relative flex items-center gap-1.5">
                    {copied > 0 ? (
                      <CheckIcon key={copied} className="share-check h-4 w-4" />
                    ) : (
                      <CopyIcon className="h-4 w-4" />
                    )}
                    <span>{copied > 0 ? t("share.copied") : t("share.copy")}</span>
                  </span>
                </button>
              </div>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied > 0 ? t("share.copied") : ""}
            </p>

            {/* Targets */}
            <ul className="mt-5 grid grid-cols-4 gap-2.5">
              {list.map((x, i) => (
                <li key={x.key} style={{ "--d": 2 + i * 0.5 } as CSSProperties}>
                  <a
                    href={x.href}
                    target={x.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    onClick={() => close(false)}
                    className="share-target group flex flex-col items-center gap-1.5"
                    style={
                      {
                        "--brand": x.brand ? brandColor(x.brand) : "#a5b4fc",
                        "--brand-ink": x.ink,
                      } as CSSProperties
                    }
                  >
                    <span className="share-target-icon grid h-12 w-12 place-items-center rounded-2xl">
                      {x.brand ? (
                        <BrandIcon name={x.brand} className="h-5 w-5" />
                      ) : (
                        <MailIcon className="h-5 w-5" />
                      )}
                    </span>
                    <span className="max-w-full truncate text-[0.7rem] text-white/60 group-hover:text-white">
                      {x.label}
                    </span>
                  </a>
                </li>
              ))}
              {canNative && (
                <li style={{ "--d": 2 + list.length * 0.5 } as CSSProperties}>
                  <button
                    type="button"
                    onClick={onNative}
                    className="share-target group flex w-full flex-col items-center gap-1.5"
                    style={{ "--brand": "#a5b4fc" } as CSSProperties}
                  >
                    <span className="share-target-icon grid h-12 w-12 place-items-center rounded-2xl">
                      <MoreIcon className="h-5 w-5" />
                    </span>
                    <span className="text-[0.7rem] text-white/60 group-hover:text-white">
                      {t("share.more")}
                    </span>
                  </button>
                </li>
              )}
            </ul>

            {/* QR for opening on a phone (desktop only) */}
            {!sheet && url && (
              <div
                className="share-qr-row mt-5 flex items-center gap-4 rounded-2xl p-3"
                style={{ "--d": 6 } as CSSProperties}
              >
                <QrCode value={url} />
                <div>
                  <p className="text-sm font-semibold text-white">{t("share.qr")}</p>
                  <p className="mt-1 font-mono text-xs break-all text-white/45">{host}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close() : show())}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={t("share.button")}
        title={t("share.button")}
        className={cn(
          "share-button relative grid h-10 w-10 place-items-center rounded-xl",
          open && "is-open",
        )}
      >
        <ShareIcon className="share-button-icon h-[1.1rem] w-[1.1rem]" />
      </button>
      {open && createPortal(panel, document.body)}
    </>
  );
}
