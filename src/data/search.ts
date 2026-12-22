import { projects } from "@/data/projects";
import { createIndex } from "@/lib/vector-search";

export const searchProjects = createIndex(
  projects.map(({ slug, title, tagline, tech, details, items }) => ({
    id: slug,
    fields: [
      { text: [title, tagline, ...tech].join(" "), weight: 3 },
      {
        text: details
          ? [details.problem, ...(details.steps ?? []).flatMap((s) => [s.title, s.text]), ...(details.features ?? []), ...details.contributions, ...details.results].join(" ")
          : (items ?? []).flatMap((item) => [item.title, item.text]).join(" "),
        weight: 1,
      },
    ],
  })),
);

export const exampleQueries = [
  "chat with documents",
  "automate a browser",
  "agent that writes code",
  "read invoices",
  "track body pose",
  "predict prices",
  "spam detection",
  "sql and dashboards",
];
