import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { renderApp } from "@/test/render";

describe("App", () => {
  it("renders the hero with the developer's name as the page heading", async () => {
    await renderApp();
    expect(screen.getByRole("heading", { level: 1, name: "Revaz Gelashvili" })).toBeInTheDocument();
  });

  it("renders every section and every project", async () => {
    await renderApp();
    for (const id of ["stack", "projects", "skills", "about", "education", "contact"]) {
      expect(document.getElementById(id)).not.toBeNull();
    }
    const list = document.querySelector("#projects ul")!;
    expect(within(list as HTMLElement).getAllByRole("article")).toHaveLength(projects.length);
  });

  it("opens external links safely", async () => {
    await renderApp();
    const external = document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]');
    expect(external.length).toBeGreaterThan(0);
    external.forEach((a) => expect(a.rel).toContain("noopener"));
  });

  it("switches language and updates <html lang>", async () => {
    const user = userEvent.setup();
    await renderApp();
    const [switcher] = screen.getAllByRole("radiogroup");
    await user.click(within(switcher!).getByRole("radio", { name: "Русский" }));
    expect(screen.getByRole("heading", { level: 1, name: "Реваз Гелашвили" })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("ru");
    expect(localStorage.getItem("cv-language")).toBe("ru");
  });

  it("toggles the mobile menu and closes it with Escape", async () => {
    const user = userEvent.setup();
    await renderApp();
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("opens the command palette with Ctrl+K and filters commands", async () => {
    const user = userEvent.setup();
    await renderApp();
    await user.keyboard("{Control>}k{/Control}");
    const input = await screen.findByRole("combobox");
    await user.type(input, "linked");
    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(1);
    expect(options[0]).toHaveTextContent("LinkedIn");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  });

  it("shows a 404 page for unknown routes", async () => {
    await renderApp("/does-not-exist");
    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
  });
});

describe("performance modes", () => {
  it("applies the chosen effects level to <html data-perf>", async () => {
    const user = userEvent.setup();
    await renderApp();
    expect(document.documentElement.dataset.perf).toBe("high");
    const toggle = screen.getByRole("button", { name: /Effects:/ });
    await user.click(toggle); // auto → high
    await user.click(toggle); // high → medium
    await user.click(toggle); // medium → low
    expect(document.documentElement.dataset.perf).toBe("low");
    expect(localStorage.getItem("cv-motion")).toBe("low");
  });
});

describe("theme", () => {
  it("switches to the light theme and remembers it", async () => {
    const user = userEvent.setup();
    await renderApp();
    await user.click(screen.getByRole("button", { name: "Switch to light theme" }));
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem("cv-theme")).toBe("light");
    await user.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});

describe("about", () => {
  it("shows the local time in Tbilisi", async () => {
    await renderApp();
    const label = screen.getByText("Time in Tbilisi");
    const time = label.parentElement!.querySelector("time")!;
    const expected = new Date(time.dateTime).toLocaleTimeString("en-US", {
      timeZone: "Asia/Tbilisi",
    });
    expect(time.textContent).toBe(expected);
  });
});
