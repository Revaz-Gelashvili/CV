import { describe, expect, it } from "vitest";
import { getBasename } from "./basename";

describe("getBasename", () => {
  it.each([
    ["/CV/", "/CV"],
    ["/CV", "/CV"],
    ["/cv/projects", "/cv"],
    ["/", "/"],
    ["/CVX", "/"],
    ["/other/CV", "/"],
  ])("%s → %s", (path, expected) => {
    expect(getBasename(path)).toBe(expected);
  });
});
