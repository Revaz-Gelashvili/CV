import { createContext, useContext } from "react";
import type { PerfMode, PerfTier } from "@/lib/performance";

export interface PerformanceState {
  /** Effective tier currently applied to the page. */
  tier: PerfTier;
  /** What the user chose; "auto" means the tier is detected. */
  mode: PerfMode;
  /** Tier the auto-detection arrived at (shown next to "Auto"). */
  detected: PerfTier;
  setMode: (mode: PerfMode) => void;
}

export const PerformanceContext = createContext<PerformanceState | null>(null);

export function usePerformance(): PerformanceState {
  const ctx = useContext(PerformanceContext);
  if (!ctx) throw new Error("usePerformance must be used inside <PerformanceProvider>");
  return ctx;
}
