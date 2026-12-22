import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "@/App";
import { projects } from "@/data/projects";

const open = (path: string) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("home page", () => {
  it("introduces an AI Engineer", () => {
    open("/");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Prasanna Vijayakumar");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("AI Engineer");
    expect(document.body).not.toHaveTextContent(/associate/i);
  });

  it("gives every link a real destination and every control a name", () => {
    const { container } = open("/");
    for (const link of container.querySelectorAll("a")) {
      const href = link.getAttribute("href") ?? "";
      expect(href, link.outerHTML).not.toBe("#");
      expect(href, link.outerHTML).not.toBe("");
      expect(href).not.toMatch(/^https:\/\/(github|linkedin)\.com\/?$/);
      expect(link).toHaveAccessibleName();
    }
    for (const button of container.querySelectorAll("button")) expect(button).toHaveAccessibleName();
  });

  it("opens every link that leaves the page in a new tab, and menu links in the same one", () => {
    const { container } = open("/");
    for (const link of container.querySelectorAll("a")) {
      const href = link.getAttribute("href")!;
      const staysHere = href === "/" || href.startsWith("/#") || href.startsWith("tel:");
      expect(link.target, href).toBe(staysHere ? "" : "_blank");
    }
  });

  it("points every in-page link at a section that exists", () => {
    const { container } = open("/");
    for (const link of container.querySelectorAll<HTMLAnchorElement>('a[href*="#"]')) {
      const id = link.getAttribute("href")!.split("#")[1];
      expect(container.querySelector(`#${id}`), `#${id}`).not.toBeNull();
    }
  });

  it("switches between dark and light and remembers it", () => {
    open("/");
    expect(document.documentElement).toHaveClass("dark");
    fireEvent.click(screen.getAllByRole("button", { name: /switch to light theme/i })[0]);
    expect(document.documentElement).toHaveClass("light");
    expect(localStorage.getItem("theme")).toBe("light");
  });
});

describe("project pages", () => {
  const detailed = projects.filter((p) => p.details);

  it("leads with NexaDev and RAGForge", () => {
    expect(detailed.slice(0, 2).map((p) => p.slug)).toEqual(["nexadev", "ragforge"]);
  });

  it.each(detailed)("renders $title", (project) => {
    open(`/projects/${project.slug}`);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(project.title);
    expect(document.title).toContain(project.title);
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { name: "The problem" })).toBeInTheDocument();
    expect(main.getByRole("heading", { name: project.details!.steps ? "How it works" : "What it can do" })).toBeInTheDocument();
  });

  it.each(projects.filter((p) => p.items))("lists everything inside $title", (project) => {
    open(`/projects/${project.slug}`);
    const main = within(screen.getByRole("main"));
    for (const { title } of project.items!) expect(main.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
  });

  it("never explains how company projects work", () => {
    for (const project of projects.filter((p) => p.kind === "Zlendo Technologies")) expect(project.details?.steps, project.title).toBeUndefined();
  });

  it("shows no project preview images, only the two portraits", () => {
    const { container } = open("/");
    expect(container.querySelectorAll("img")).toHaveLength(2);
  });

  it("lists three smaller projects and links to GitHub for the rest", () => {
    open("/");
    const list = screen.getByRole("heading", { name: "More projects" }).nextElementSibling!;
    expect(list.children).toHaveLength(3);
    expect(screen.getByRole("link", { name: "See all on GitHub" })).toHaveAttribute("href", expect.stringContaining("github.com/Prasannavij"));
  });

  it("lists work that has no public link without linking anywhere", () => {
    open("/");
    const row = screen.getAllByText("Ticket Raising System")[0].closest("li")!;
    expect(row.querySelector("a")).toBeNull();
  });

  it("shows the 404 page for an unknown project", () => {
    open("/projects/nope");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("404");
  });
});
