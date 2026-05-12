import React from "react";
import { PROFILE, EDUCATION } from "@/lib/portfolioData";

export const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
          <p className="mono-label mb-4">// 01 · about</p>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-white leading-[1.05]">
            Code, ship,
            <br />
            <span className="text-[#D97757]">repeat.</span>
          </h2>
        </div>

        <div className="lg:col-span-8 space-y-10">
          <p
            data-testid="about-bio"
            className="text-lg md:text-xl text-zinc-200 leading-relaxed"
          >
            {PROFILE.bio}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-zinc-900 p-6 bg-zinc-950">
              <p className="mono-label mb-3">Education</p>
              <h3 className="font-display text-xl font-bold text-white">
                {EDUCATION.degree}
              </h3>
              <p className="text-zinc-400 mt-2 text-sm">{EDUCATION.institute}</p>
              <div className="mt-4 flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>{EDUCATION.period}</span>
                <span className="text-[#D97757]">CGPA · {EDUCATION.gpa}</span>
              </div>
            </div>

            <div className="border border-zinc-900 p-6 bg-zinc-950">
              <p className="mono-label mb-3">Currently</p>
              <h3 className="font-display text-xl font-bold text-white">
                Building with Claude
              </h3>
              <p className="text-zinc-400 mt-2 text-sm">
                Completed every Anthropic certification track. Exploring agentic
                workflows, MCP servers and applied prompting.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-mono text-zinc-500">
                <span className="inline-block w-2 h-2 bg-[#D97757] animate-pulse" />
                <span>{PROFILE.available}</span>
              </div>
            </div>
          </div>

          {/* Philosophy */}
          <div className="border-l-2 border-[#D97757] pl-6 py-2">
            <p className="font-display text-lg md:text-xl text-zinc-100 italic">
              "I'm comfortable picking up existing codebases, writing
              maintainable code, and shipping features that real users
              experience."
            </p>
            <p className="mono-label mt-3">— My working principle</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
