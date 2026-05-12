import React, { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/portfolioData";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-black/60 border-b border-zinc-900"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#hero"
          data-testid="navbar-logo"
          className="font-display font-black tracking-tighter text-lg flex items-center gap-2"
        >
          <span className="inline-block w-2 h-2 bg-[#D97757]" />
          ganesh<span className="text-[#D97757]">.</span>m
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                data-testid={`nav-link-${l.id}`}
                className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400 hover:text-[#D97757] transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          data-testid="navbar-cta"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-[#D97757] text-black font-mono text-[11px] tracking-[0.18em] uppercase hover:bg-[#E88B6E] transition-colors"
        >
          Hire me
        </a>

        <button
          aria-label="Toggle menu"
          data-testid="mobile-menu-toggle"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 text-zinc-200"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div
          data-testid="mobile-menu"
          className="md:hidden border-t border-zinc-900 bg-black/95 backdrop-blur-xl"
        >
          <ul className="flex flex-col px-5 py-4 gap-4">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={close}
                  data-testid={`mobile-nav-${l.id}`}
                  className="font-mono text-xs tracking-[0.18em] uppercase text-zinc-300 hover:text-[#D97757]"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={close}
                data-testid="mobile-cta"
                className="inline-flex px-4 py-2 bg-[#D97757] text-black font-mono text-[11px] tracking-[0.18em] uppercase"
              >
                Hire me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
