import React from "react";
import { ANTHROPIC_CERTS, OTHER_CERTS } from "@/lib/portfolioData";
import { Award, Sparkles, CheckCircle2 } from "lucide-react";

const ANTHROPIC_BANNER =
  "https://static.prod-images.emergentagent.com/jobs/626ee57e-2acc-41a4-a596-e2eb0eab6e10/images/50f4a32ea1591d0f4b57e5456dd728afb5e072f0dc29d311cee37f51673d8dab.png";

export const Certifications = () => {
  return (
    <section
      id="certifications"
      data-testid="certifications-section"
      className="relative py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="mb-14 max-w-2xl">
        <p className="mono-label mb-3">// 05 · proof</p>
        <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-white">
          Certifications.
        </h2>
      </div>

      {/* Anthropic Highlight Banner */}
      <div
        data-testid="anthropic-banner"
        className="relative overflow-hidden border border-[#D97757]/40 bg-gradient-to-br from-[#D97757]/10 to-zinc-950 mb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={14} className="text-[#D97757]" />
              <p className="mono-label text-[#D97757]">Featured Achievement</p>
            </div>
            <h3 className="font-display text-2xl md:text-4xl font-black text-white tracking-tighter leading-[1.05]">
              Completed every Anthropic
              <br />
              certification<span className="text-[#D97757]">.</span>
            </h3>
            <p className="text-zinc-300 mt-5 leading-relaxed max-w-xl">
              From Claude API fundamentals to Building MCP Servers and AI
              Fluency — I went deep on the entire Anthropic learning track to
              build production-ready AI experiences.
            </p>
            <div className="flex items-center gap-6 mt-6">
              <div>
                <p className="font-display text-3xl font-black text-[#D97757]">
                  {ANTHROPIC_CERTS.length}
                </p>
                <p className="mono-label">Anthropic certs</p>
              </div>
              <div className="h-10 w-px bg-zinc-800" />
              <div>
                <p className="font-display text-3xl font-black text-white">100%</p>
                <p className="mono-label">Track complete</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 relative min-h-[240px] md:min-h-0">
            <img
              src={ANTHROPIC_BANNER}
              alt="Anthropic certification visual"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#D97757]/30 via-transparent to-transparent md:bg-gradient-to-l" />
          </div>
        </div>
      </div>

      {/* Anthropic certs grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-900 border border-zinc-900 mb-14">
        {ANTHROPIC_CERTS.map((c, i) => (
          <article
            key={c.name}
            data-testid={`anthropic-cert-${i}`}
            className="anthropic-card p-6 group"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="mono-label text-[#D97757]">{c.track}</span>
              <CheckCircle2 size={16} className="text-[#D97757]" />
            </div>
            <h4 className="font-display text-lg font-bold text-white leading-snug">
              {c.name}
            </h4>
            <p className="text-zinc-400 text-sm mt-3 leading-relaxed">{c.note}</p>
            <p className="mono-label mt-5">// {c.issuer}</p>
          </article>
        ))}
      </div>

      {/* Other certs */}
      <div>
        <p className="mono-label mb-5 flex items-center gap-2">
          <Award size={12} /> Additional certifications
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-900 border border-zinc-900">
          {OTHER_CERTS.map((c, i) => (
            <div
              key={c.name}
              data-testid={`other-cert-${i}`}
              className="bg-zinc-950 p-5 flex items-center justify-between gap-4 hover:bg-zinc-900 transition-colors"
            >
              <div className="min-w-0">
                <h5 className="font-display font-semibold text-white text-base truncate">
                  {c.name}
                </h5>
                <p className="text-zinc-500 text-xs mt-1 font-mono">{c.issuer}</p>
              </div>
              <span className="mono-label whitespace-nowrap">{c.date}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
