import { afterEach, describe, expect, it, vi } from "vitest";
import { readStoredTheme } from "./theme";

function mockScheme(light: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: query.includes("light") ? light : false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
}

describe("readStoredTheme", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("follows the device colour scheme when nothing is saved", () => {
    mockScheme(true);
    expect(readStoredTheme()).toBe("light");
    mockScheme(false);
    expect(readStoredTheme()).toBe("dark");
  });

  it("prefers the visitor's saved choice over the device", () => {
    mockScheme(true);
    localStorage.setItem("cv-theme", "dark");
    expect(readStoredTheme()).toBe("dark");
  });
});
