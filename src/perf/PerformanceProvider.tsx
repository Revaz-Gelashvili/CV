import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  applyTier,
  capForBattery,
  classifyDevice,
  PERF_MEASURED_KEY,
  PERF_STORAGE_KEY,
  readSignals,
  readStoredMode,
  refineTier,
  sampleFrames,
  type PerfMode,
  type PerfTier,
} from "@/lib/performance";
import { PerformanceContext } from "./context";

interface BatteryManager {
  level: number;
  charging: boolean;
}

function readCachedTier(): PerfTier | null {
  try {
    const v = sessionStorage.getItem(PERF_MEASURED_KEY);
    return v === "high" || v === "medium" || v === "low" ? v : null;
  } catch {
    return null;
  }
}

export function PerformanceProvider({
  children,
  initialTier,
}: {
  children: ReactNode;
  initialTier: PerfTier;
}) {
  const [mode, setModeState] = useState<PerfMode>(readStoredMode);
  const [detected, setDetected] = useState<PerfTier>(() => readCachedTier() ?? initialTier);
  const tier = mode === "auto" ? detected : mode;

  // Apply the effective tier to <html data-perf>, which the CSS keys off.
  useEffect(() => applyTier(tier), [tier]);

  // Refine the static estimate with a real frame-rate probe, once per session.
  useEffect(() => {
    if (readCachedTier() || readSignals().reducedMotion) return;
    let cancelled = false;

    const run = async () => {
      let next = refineTier(detected, await sampleFrames(90));
      const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryManager> };
      try {
        const battery = await nav.getBattery?.();
        if (battery) next = capForBattery(next, battery.level, battery.charging);
      } catch {
        /* Battery API unavailable */
      }
      if (cancelled) return;
      setDetected(next);
      try {
        sessionStorage.setItem(PERF_MEASURED_KEY, next);
      } catch {
        /* ignore */
      }
    };

    // Measure after the intro animations settle and only while the tab is visible.
    const start = () => {
      if (document.visibilityState === "visible") void run();
      else document.addEventListener("visibilitychange", start, { once: true });
    };
    const timer = window.setTimeout(start, 1500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", start);
    };
    // Runs once on mount; `detected` is the starting point only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Follow changes of the OS "reduce motion" setting.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setDetected(classifyDevice(readSignals()));
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause every CSS animation while the tab is hidden.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      if (document.hidden) root.dataset.paused = "true";
      else delete root.dataset.paused;
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const setMode = useCallback((next: PerfMode) => {
    setModeState(next);
    try {
      localStorage.setItem(PERF_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ tier, mode, detected, setMode }), [tier, mode, detected, setMode]);

  return <PerformanceContext.Provider value={value}>{children}</PerformanceContext.Provider>;
}
