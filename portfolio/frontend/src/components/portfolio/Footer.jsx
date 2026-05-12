import React from "react";
import { PROFILE } from "@/lib/portfolioData";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="relative border-t border-zinc-900 bg-black"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-display font-black text-2xl tracking-tighter text-white">
            ganesh<span className="text-[#D97757]">.</span>m
          </p>
          <p className="text-zinc-500 text-sm mt-3 max-w-xs">
            Full-stack developer & AI builder. Crafted with care from Jabalpur.
          </p>
        </div>

        <div className="md:text-center">
          <p className="mono-label mb-3">Get in touch</p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono text-sm text-zinc-300 hover:text-[#D97757] transition-colors"
          >
            {PROFILE.email}
          </a>
        </div>

        <div className="md:text-right">
          <p className="mono-label">© {year} · all rights reserved</p>
          <p className="font-mono text-[11px] text-zinc-600 mt-2">
            Built with React, FastAPI · Designed end-to-end.
          </p>
        </div>
      </div>
      <div className="overflow-hidden border-t border-zinc-900 py-6 select-none">
        <div className="marquee-track flex whitespace-nowrap gap-12 font-display font-black tracking-tighter text-[12vw] leading-none text-zinc-900">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              GANESH MAURYA <span className="text-[#D97757]">·</span>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
