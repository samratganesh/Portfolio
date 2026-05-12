import React from "react";
import { SKILLS } from "@/lib/portfolioData";

export const Skills = () => {
  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
        <div>
          <p className="mono-label mb-3">// 02 · stack</p>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-white">
            The Toolbox
          </h2>
        </div>
        <p className="max-w-md text-zinc-400 text-sm md:text-base">
          A working set, not a wishlist. These are the tools I reach for when
          shipping real features.
        </p>
      </div>

      {/* Terminal bar */}
      <div
        className="font-mono text-xs text-zinc-500 mb-6 flex items-center gap-3 border border-zinc-900 px-4 py-2.5 bg-zinc-950"
        data-testid="skills-terminal-prompt"
      >
        <span className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D97757]" />
        </span>
        <span className="text-zinc-600">~/ganesh</span>
        <span className="text-[#D97757]">$</span>
        <span>cat skills.json</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-900 border border-zinc-900">
        {SKILLS.map((s) => (
          <div
            key={s.group}
            data-testid={`skill-card-${s.group}`}
            className="bg-zinc-950 p-6 md:p-7 hover:bg-zinc-900/70 transition-colors group"
          >
            <div className="flex items-center justify-between mb-5">
              <p className="mono-label group-hover:text-[#D97757] transition-colors">
                {s.title}
              </p>
              <span className="font-mono text-[10px] text-zinc-700">
                /{String(SKILLS.indexOf(s) + 1).padStart(2, "0")}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li
                  key={item}
                  className="font-mono text-[11px] tracking-wide px-2.5 py-1.5 border border-zinc-800 text-zinc-300 hover:border-[#D97757] hover:text-[#D97757] transition-colors"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
