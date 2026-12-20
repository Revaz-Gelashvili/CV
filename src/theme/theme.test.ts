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

  it("defaults to dark for first-time visitors, whatever the device prefers", () => {
    mockScheme(true);
    expect(readStoredTheme()).toBe("dark");
  });

  it("restores the visitor's saved choice", () => {
    localStorage.setItem("cv-theme", "light");
    expect(readStoredTheme()).toBe("light");
  });
});
