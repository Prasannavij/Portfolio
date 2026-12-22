import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import Section from "@/components/Section";
import { projects } from "@/data/projects";
import { exampleQueries, searchProjects } from "@/data/search";
import { cn } from "@/lib/utils";

const CENTER = 200;
const MIN_RADIUS = 52;
const MAX_RADIUS = 165;

const SearchSection = () => {
  const [query, setQuery] = useState(exampleQueries[0]);
  const results = useMemo(() => searchProjects(query), [query]);
  const scores = new Map(results.map((r) => [r.id, r.score]));
  const best = results[0].score;
  const top = results.filter((r) => r.score > 0).slice(0, 3);

  return (
    <Section
      id="search"
      title="Search my work"
      intro="A small vector search running in your browser. Search anything I've learned or built, and the closest projects move toward it."
    >
      <div className="grid items-center grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2">
        <Reveal from="left" className="min-w-0">
          <label className="flex items-center gap-3 rounded-md border border-border bg-card px-4 focus-within:border-primary">
            <Search size={18} className="shrink-0 text-primary" aria-hidden="true" />
            <span className="sr-only">Describe a problem</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe a problem"
              className="h-14 w-full min-w-0 bg-transparent text-base focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {exampleQueries.map((example) => (
              <button
                key={example}
                type="button"
                aria-pressed={query === example}
                onClick={() => setQuery(example)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm transition-colors hover:border-primary",
                  query === example ? "border-primary text-primary" : "border-border text-muted-foreground",
                )}
              >
                {example}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="mt-8 lg:min-h-[16rem]">
            {top.length ? (
              <ol className="space-y-5">
                {top.map(({ id, score }) => {
                  const project = projects.find((p) => p.slug === id)!;
                  const name = <span className="font-medium">{project.title}</span>;
                  return (
                    <li key={id}>
                      <div className="flex items-baseline justify-between gap-4">
                        {project.details || project.items ? (
                          <Link to={`/projects/${id}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">
                            {name}
                          </Link>
                        ) : project.links.length ? (
                          <a href={project.links[0].href} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">
                            {name}
                          </a>
                        ) : (
                          name
                        )}
                        <span className="font-mono text-sm text-muted-foreground">{score.toFixed(2)}</span>
                      </div>
                      {project.tech.length > 0 && <p className="mt-0.5 text-sm text-muted-foreground">{project.tech.join(", ")}</p>}
                      <div className="mt-2 h-1.5 rounded-full bg-muted" aria-hidden="true">
                        <motion.div className="h-full origin-left rounded-full bg-primary" initial={false} animate={{ scaleX: score / best }} />
                      </div>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <p className="text-muted-foreground">
                {query.trim() ? "No close match. Try words like agent, documents or vision." : "Type something to search."}
              </p>
            )}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">TF-IDF vectors, ranked by cosine similarity.</p>
        </Reveal>

        <Reveal from="right">
          <svg viewBox="-35 5 470 390" className="mx-auto w-full max-w-lg" aria-hidden="true">
            {[MIN_RADIUS, 108, MAX_RADIUS].map((r) => (
              <circle key={r} cx={CENTER} cy={CENTER} r={r} className="fill-none stroke-border" strokeDasharray="3 5" />
            ))}
            {projects.map(({ slug, title, shortTitle }, i) => {
              const score = scores.get(slug) ?? 0;
              const closeness = best > 0 ? score / best : 0;
              const angle = (i / projects.length) * 2 * Math.PI - Math.PI / 2;
              const radius = MAX_RADIUS - closeness * (MAX_RADIUS - MIN_RADIUS);
              const x = CENTER + radius * Math.cos(angle);
              const y = CENTER + radius * Math.sin(angle);
              const near = top.some((r) => r.id === slug);
              return (
                <g key={slug}>
                  <motion.line
                    x1={CENTER}
                    y1={CENTER}
                    initial={false}
                    animate={{ x2: x, y2: y, opacity: near ? 0.25 + closeness * 0.6 : 0 }}
                    className="stroke-primary"
                    strokeWidth={1.5}
                  />
                  <motion.g initial={false} animate={{ x, y }} transition={{ type: "spring", stiffness: 90, damping: 16 }}>
                    <circle r={near ? 7 : 4.5} className={near ? "fill-primary" : "fill-muted-foreground"} />
                    <text
                      y={y < CENTER ? -13 : 21}
                      textAnchor="middle"
                      className={cn("text-[11px]", near ? "fill-foreground font-medium" : "fill-muted-foreground")}
                    >
                      {shortTitle ?? title}
                    </text>
                  </motion.g>
                </g>
              );
            })}
            <circle cx={CENTER} cy={CENTER} r={10} className="fill-accent" />
            <circle cx={CENTER} cy={CENTER} r={18} className="fill-none stroke-accent opacity-40" />
          </svg>
        </Reveal>
      </div>
    </Section>
  );
};

export default SearchSection;
