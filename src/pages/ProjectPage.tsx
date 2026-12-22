import { ArrowLeft, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Pipeline from "@/components/Pipeline";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import NotFound from "./NotFound.tsx";

const ProjectPage = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug && (p.details || p.items));

  useEffect(() => {
    if (project) document.title = `${project.title} | ${profile.name}`;
  }, [project]);

  if (!project) return <NotFound />;
  const { details, items } = project;

  return (
    <>
      <Navbar />
      <main className="px-4 pb-20 pt-28 md:px-8">
        <article className="mx-auto max-w-6xl">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft size={16} /> All projects
          </Link>
          <Reveal from="left">
            <header className="mt-8 max-w-3xl">
              <p className="text-muted-foreground">{project.kind}</p>
              <h1 className="mt-1 font-display text-5xl uppercase leading-tight md:text-7xl">{project.title}</h1>
              <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{project.tagline}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {project.tech.map((t) => (
                  <li key={t} className="tech-badge">
                    {t}
                  </li>
                ))}
              </ul>
              {project.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      {link.label} <ExternalLink size={16} />
                    </a>
                  ))}
                </div>
              )}
            </header>
          </Reveal>

          {items && (
            <section className="mt-14">
              <h2 className="mb-6 text-xl font-bold uppercase">What's inside</h2>
              <ul className="grid gap-5 md:grid-cols-2">
                {items.map((item) => (
                  <li key={item.title}>
                    <Reveal className="h-full">
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="card group block h-full p-5">
                        <h3 className="flex items-center justify-between gap-4 text-lg font-semibold group-hover:text-primary">
                          {item.title} <ExternalLink size={16} className="shrink-0" aria-hidden="true" />
                        </h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
                      </a>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {details && (
            <>
              <section className="mt-14 max-w-3xl">
                <h2 className="text-xl font-bold uppercase">The problem</h2>
                <Reveal>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{details.problem}</p>
                </Reveal>
              </section>

              {details.steps && (
                <section className="mt-14">
                  <h2 className="mb-6 text-xl font-bold uppercase">How it works</h2>
                  <Reveal from="right">
                    <Pipeline steps={details.steps} />
                  </Reveal>
                </section>
              )}
              {details.features && (
                <section className="mt-14">
                  <h2 className="mb-6 text-xl font-bold uppercase">What it can do</h2>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {details.features.map((feature) => (
                      <li key={feature} className="border border-border bg-card p-5 text-lg font-medium">
                        <Reveal from="right">{feature}</Reveal>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="mt-14 grid gap-12 md:grid-cols-2">
                {[
                  { title: "What I did", items: details.contributions },
                  { title: "Results", items: details.results },
                ].map(({ title, items }) => (
                  <Reveal key={title}>
                    <section>
                      <h2 className="text-xl font-bold uppercase">{title}</h2>
                      <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
};

export default ProjectPage;
