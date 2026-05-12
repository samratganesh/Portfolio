import React from "react";
import { PROJECTS } from "@/lib/portfolioData";
import { ArrowUpRight } from "lucide-react";

export const Projects = () => {
  return (
    <section
      id="projects"
      data-testid="projects-section"
      className="relative py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
        <div>
          <p className="mono-label mb-3">// 04 · selected work</p>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-white">
            Projects.
          </h2>
        </div>
        <p className="max-w-md text-zinc-400 text-sm md:text-base">
          Real builds, not tutorials. Each one shipped end-to-end — from
          requirement to deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
        {PROJECTS.map((p, i) => {
          const span =
            i === 0 ? "md:col-span-4" : i === 1 ? "md:col-span-2" : "md:col-span-3";
          const tall = i === 0 ? "md:row-span-2" : "";
          return (
            <article
              key={p.id}
              data-testid={`project-card-${p.id}`}
              className={`group relative overflow-hidden border border-zinc-900 bg-zinc-950 ${span} ${tall} flex flex-col transition-all hover:border-[#D97757]`}
            >
              {p.image && (
                <div className="relative aspect-[16/10] md:aspect-auto md:h-64 overflow-hidden border-b border-zinc-900">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  {p.highlight && (
                    <span
                      data-testid="project-flagship-badge"
                      className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 bg-[#D97757] text-black"
                    >
                      Flagship · Claude API
                    </span>
                  )}
                </div>
              )}

              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <p className="mono-label">{p.year}</p>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${p.name}`}
                    data-testid={`project-link-${p.id}`}
                    className="text-zinc-400 hover:text-[#D97757] transition-colors"
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white tracking-tight">
                  {p.name}
                </h3>
                <p className="text-[#D97757] text-sm mt-1 font-mono">{p.tagline}</p>
                <p className="text-zinc-400 text-sm leading-relaxed mt-4 flex-1">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[10px] tracking-wide px-2 py-1 border border-zinc-800 text-zinc-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
