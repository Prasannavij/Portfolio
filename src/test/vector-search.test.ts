import { describe, expect, it } from "vitest";
import { exampleQueries, searchProjects } from "@/data/search";

describe("project search", () => {
  it.each([
    ["chat with documents", "ragforge"],
    ["automate a browser", "browser-agent"],
    ["agent that writes code", "nexadev"],
    ["read invoices", "idocx"],
    ["track body pose", "fitvision"],
    ["count exercise reps", "fitvision"],
    ["physiotherapy", "fitvision"],
    ["predict prices", "machine-learning-models"],
    ["spam detection", "language-projects"],
    ["blur faces", "computer-vision-projects"],
    ["loan checker", "apps"],
    ["sql and dashboards", "data-analytics-projects"],
    ["3D rendering", "zlendorealty"],
    ["clean SQL data", "data-analytics-projects"],
    ["raise a ticket", "ticketing-system"],
    ["power bi dashboard", "data-analytics-projects"],
  ])("finds the right project for %j", (query, slug) => {
    expect(searchProjects(query)[0].id).toBe(slug);
  });

  it("covers every example shown on the page", () => {
    for (const query of exampleQueries) expect(searchProjects(query)[0].score, query).toBeGreaterThan(0.1);
  });

  it("scores between 0 and 1, and matches nothing for unknown or empty text", () => {
    for (const { score } of searchProjects("vector database agent")) {
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(1);
    }
    for (const query of ["", "the of and", "zzqx"]) expect(searchProjects(query).every((r) => r.score === 0)).toBe(true);
  });
});
