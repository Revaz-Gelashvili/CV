/**
 * Device performance tiers. The tier drives how much motion and how many
 * GPU-heavy effects (blur, backdrop-filter, pointer tracking) the site uses.
 *
 *   high   – everything on
 *   medium – background stops drifting, otherwise full
 *   low    – no blur/backdrop-filter, no looping decorative animation,
 *            reveals become simple fades
 */
export type PerfTier = "high" | "medium" | "low";
export type PerfMode = "auto" | PerfTier;

export const PERF_TIERS: readonly PerfTier[] = ["high", "medium", "low"];
export const PERF_MODES: readonly PerfMode[] = ["auto", ...PERF_TIERS];
export const PERF_STORAGE_KEY = "cv-motion";
export const PERF_MEASURED_KEY = "cv-perf-measured";

export interface DeviceSignals {
  /** navigator.hardwareConcurrency */
  cores?: number;
  /** navigator.deviceMemory, GB (Chromium only) */
  memory?: number;
  /** Data Saver is on */
  saveData?: boolean;
  /** navigator.connection.effectiveType */
  effectiveType?: string;
  reducedMotion: boolean;
  /** Touch-first device with a small screen (phone) */
  mobile: boolean;
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean; effectiveType?: string };
}

export function readSignals(): DeviceSignals {
  const nav = (typeof navigator !== "undefined" ? navigator : {}) as NavigatorWithHints;
  const mq = (q: string) =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia(q).matches
      : false;
  return {
    cores: nav.hardwareConcurrency,
    memory: nav.deviceMemory,
    saveData: nav.connection?.saveData,
    effectiveType: nav.connection?.effectiveType,
    reducedMotion: mq("(prefers-reduced-motion: reduce)"),
    mobile: mq("(pointer: coarse)") && mq("(max-width: 820px)"),
  };
}

/** Static estimate from hardware hints, available before the first frame. */
export function classifyDevice(s: DeviceSignals): PerfTier {
  if (s.reducedMotion) return "low";
  if (s.saveData || s.effectiveType === "slow-2g" || s.effectiveType === "2g") return "low";

  let score = 0;
  if (s.cores !== undefined) score += s.cores >= 8 ? 2 : s.cores >= 4 ? 1 : s.cores <= 2 ? -2 : 0;
  if (s.memory !== undefined)
    score += s.memory >= 8 ? 2 : s.memory >= 4 ? 1 : s.memory <= 2 ? -2 : 0;
  if (s.mobile) score -= 1;

  if (score >= 0 && s.mobile) return "medium"; // phones: high-DPI, thermally limited
  if (score >= 2) return "high";
  if (score >= 0) return "medium";
  return "low";
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
};

const percentile = (xs: number[], p: number) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))]!;
};

/**
 * Refines the tier from real frame times (ms) measured while the page animates.
 * Smooth (~60 fps) devices may move up from medium (unless `allowHigh` is
 * false, as for phones); janky ones move down.
 */
export function refineTier(current: PerfTier, frameTimes: number[], allowHigh = true): PerfTier {
  if (frameTimes.length < 8) return current;
  const med = median(frameTimes);
  const p90 = percentile(frameTimes, 90);

  if (med > 28) return "low"; // below ~35 fps
  if (med > 20 || p90 > 40) return current === "high" ? "medium" : "low"; // below ~50 fps or heavy jank
  if (allowHigh && current === "medium" && med <= 17.5 && p90 <= 22) return "high";
  return current;
}

/** Low battery and not charging: cap at medium to save power. */
export function capForBattery(tier: PerfTier, level: number, charging: boolean): PerfTier {
  return !charging && level < 0.2 && tier === "high" ? "medium" : tier;
}

export function isPerfMode(v: unknown): v is PerfMode {
  return typeof v === "string" && (PERF_MODES as readonly string[]).includes(v);
}

export function readStoredMode(): PerfMode {
  try {
    const v = localStorage.getItem(PERF_STORAGE_KEY);
    return isPerfMode(v) ? v : "auto";
  } catch {
    return "auto";
  }
}

export function applyTier(tier: PerfTier) {
  document.documentElement.dataset.perf = tier;
}

/**
 * Collects frame durations with requestAnimationFrame: up to `count` frames,
 * but never longer than `maxMs`, so a struggling device is judged quickly.
 */
export function sampleFrames(count = 90, maxMs = 2000): Promise<number[]> {
  return new Promise((resolve) => {
    const times: number[] = [];
    const start = performance.now();
    let last = start;
    const tick = (now: number) => {
      times.push(now - last);
      last = now;
      if (times.length < count && now - start < maxMs) requestAnimationFrame(tick);
      else resolve(times.slice(3)); // drop warm-up frames
    };
    requestAnimationFrame(tick);
  });
}
