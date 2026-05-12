import React from "react";
import { PROFILE, STATS } from "@/lib/portfolioData";
import { ArrowDownRight, MapPin, Download } from "lucide-react";

const HERO_BG =
  "https://static.prod-images.emergentagent.com/jobs/626ee57e-2acc-41a4-a596-e2eb0eab6e10/images/bc5851a2b44ca1bb54f4c1d180d068be68853e59e25e57bf47600c2241ac812f.png";

export const Hero = () => {
  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-[100svh] w-full overflow-hidden grain"
    >
      {/* Background image */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden />
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          background:
            "linear-gradient(180deg, rgba(5,5,5,0.0) 30%, rgba(5,5,5,0.6) 75%, rgba(5,5,5,1) 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 pt-36 pb-24 md:pt-44 md:pb-32 flex flex-col gap-12">
        {/* Top meta row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 mono-label">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D97757] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D97757]" />
            </span>
            <span>Available for hire · 2026</span>
          </div>
          <div className="mono-label flex items-center gap-2">
            <MapPin size={12} /> {PROFILE.location}
          </div>
        </div>

        {/* Main headline */}
        <div className="max-w-5xl">
          <p className="mono-label mb-6" data-testid="hero-eyebrow">
            // portfolio · v2026.01
          </p>
          <h1
            data-testid="hero-headline"
            className="font-display font-black text-4xl sm:text-6xl lg:text-[6.5rem] leading-[0.95] tracking-tighter text-white"
          >
            Ganesh
            <br />
            Maurya<span className="text-[#D97757]">.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl text-zinc-300 leading-relaxed">
            Full-Stack Developer & AI Builder. I ship production-grade web apps
            and tools — recently completed{" "}
            <span className="text-[#D97757] font-semibold">
              every Anthropic certification
            </span>{" "}
            to go deeper on building with Claude.
            <span className="cursor-blink" />
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            data-testid="hero-cta-projects"
            className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#D97757] text-black font-mono text-xs tracking-[0.2em] uppercase hover:bg-[#E88B6E] transition-all"
          >
            View Projects
            <ArrowDownRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </a>
          <a
            href="#contact"
            data-testid="hero-cta-contact"
            className="inline-flex items-center gap-3 px-6 py-3.5 border border-zinc-700 text-zinc-100 font-mono text-xs tracking-[0.2em] uppercase hover:border-[#D97757] hover:text-[#D97757] transition-all"
          >
            Get in touch
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            download="Ganesh_Maurya_Resume.pdf"
            data-testid="hero-cta-resume"
            className="group inline-flex items-center gap-3 px-6 py-3.5 border border-zinc-700 text-zinc-100 font-mono text-xs tracking-[0.2em] uppercase hover:border-[#D97757] hover:text-[#D97757] transition-all"
          >
            <Download size={14} className="transition-transform group-hover:translate-y-0.5" />
            Resume · PDF
          </a>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-900 border border-zinc-900 mt-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              data-testid={`hero-stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="bg-black/70 backdrop-blur-sm p-5 md:p-6"
            >
              <div className="font-display text-3xl md:text-4xl font-black text-white">
                {s.value}
              </div>
              <div className="mono-label mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
