import { describe, expect, it } from "vitest";
import en from "./locales/en.json";
import ru from "./locales/ru.json";
import ka from "./locales/ka.json";
import { projects } from "@/data/projects";

type Tree = { [key: string]: string | Tree };

function keys(tree: Tree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([k, v]) =>
    typeof v === "string" ? [`${prefix}${k}`] : keys(v, `${prefix}${k}.`),
  );
}

describe("locales", () => {
  const reference = keys(en).sort();

  it.each([
    ["ru", ru],
    ["ka", ka],
  ])("%s has exactly the same keys as en", (_, locale) => {
    expect(keys(locale as Tree).sort()).toEqual(reference);
  });

  it.each([
    ["en", en],
    ["ru", ru],
    ["ka", ka],
  ])("%s has no empty strings", (_, locale) => {
    const tree = locale as Tree;
    const empty = keys(tree).filter((k) => {
      const value = k.split(".").reduce<Tree | string>((node, part) => (node as Tree)[part]!, tree);
      return typeof value !== "string" || value.trim() === "";
    });
    expect(empty).toEqual([]);
  });

  it("has a title and description for every project", () => {
    for (const p of projects) {
      expect(reference).toContain(`projects.${p.id}.title`);
      expect(reference).toContain(`projects.${p.id}.description`);
    }
  });
});
