import React from "react";
import { EXPERIENCE } from "@/lib/portfolioData";

export const Experience = () => {
  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="relative py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="mb-14 max-w-2xl">
        <p className="mono-label mb-3">// 03 · work</p>
        <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-white">
          Where I've shipped.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-3 hidden lg:block">
          <div className="font-mono text-xs text-zinc-500 sticky top-28">
            timeline
            <div className="w-full h-px bg-zinc-900 my-3" />
            {EXPERIENCE.map((e, i) => (
              <div key={e.company} className="flex items-center gap-2 my-2">
                <span
                  className={`w-2 h-2 ${i === 0 ? "bg-[#D97757]" : "bg-zinc-700"}`}
                />
                <span className="text-zinc-400">{e.period.split("—")[1].trim()}</span>
              </div>
            ))}
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-px bg-zinc-900 border border-zinc-900">
          {EXPERIENCE.map((e, i) => (
            <article
              key={e.company}
              data-testid={`experience-${i}`}
              className="bg-black p-7 md:p-10 hover:bg-zinc-950 transition-colors group"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                    {e.role}
                  </h3>
                  <p className="text-[#D97757] font-mono text-sm mt-2 tracking-wide">
                    @ {e.company}
                  </p>
                </div>
                <div className="text-right">
                  <p className="mono-label">{e.period}</p>
                  <p className="text-xs text-zinc-500 mt-1">{e.type}</p>
                </div>
              </div>

              <ul className="space-y-3 max-w-3xl">
                {e.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 text-zinc-300 leading-relaxed">
                    <span className="text-[#D97757] font-mono mt-1 select-none">
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
