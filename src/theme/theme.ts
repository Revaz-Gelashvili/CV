import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "cv-theme";
const THEME_COLOR: Record<Theme, string> = { dark: "#050508", light: "#f6f6fb" };

const systemQuery = () =>
  typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-color-scheme: light)")
    : null;

function storedTheme(): Theme | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

/** Saved choice → the device's colour scheme → dark. */
export function readStoredTheme(): Theme {
  return storedTheme() ?? (systemQuery()?.matches ? "light" : "dark");
}

/**
 * Until the visitor picks a theme by hand, follow the device when it switches
 * (e.g. automatic light/dark by time of day).
 */
export function followSystemTheme(): void {
  systemQuery()?.addEventListener("change", (e) => {
    if (storedTheme() === null) applyTheme(e.matches ? "light" : "dark", false);
  });
}

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

const listeners = new Set<() => void>();

/** Applies the theme to <html> and remembers it. Dark is the default look. */
export function applyTheme(theme: Theme, persist = true): void {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* private mode: theme just won't persist */
    }
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "dark");
}
