import { afterEach, describe, expect, it, vi } from "vitest";
import { detectLanguage } from "./config";

describe("detectLanguage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("uses the first supported device language", () => {
    vi.stubGlobal("navigator", { languages: ["de-DE", "ka-GE", "ru-RU"] });
    expect(detectLanguage()).toBe("ka");
  });

  it("falls back to English", () => {
    vi.stubGlobal("navigator", { languages: ["de-DE"] });
    expect(detectLanguage()).toBe("en");
  });

  it("prefers a language chosen by hand", () => {
    vi.stubGlobal("navigator", { languages: ["ru-RU"] });
    localStorage.setItem("cv-language", "en");
    expect(detectLanguage()).toBe("en");
  });
});
