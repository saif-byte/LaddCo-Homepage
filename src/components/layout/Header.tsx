"use client";

import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Clients", href: "#clients" },
  { label: "Industries", href: "#industries" },
  { label: "Presence", href: "#presence" },
] as const;

function LaddLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Ladd & Co. logo mark"
    >
      {/* Stylized vertical bar icon matching the source */}
      <rect x="2" y="4" width="5" height="32" fill="currentColor" />
      <rect x="10" y="12" width="5" height="24" fill="currentColor" />
      <rect x="18" y="8" width="5" height="28" fill="currentColor" />
      <rect x="26" y="16" width="5" height="20" fill="currentColor" />
    </svg>
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#f5f2ed]/95 backdrop-blur-sm border-b border-[#2a2a27]/8"
            : "bg-[#f5f2ed]"
        )}
      >
        <div className="flex items-center justify-between px-5 md:px-8 lg:px-12 h-14 md:h-16">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Ladd & Co. — Home"
          >
            <LaddLogo className="w-7 h-7 text-[#2a2a27] group-hover:text-[#c0513a] transition-colors duration-300" />
            <span
              className="text-[#2a2a27] tracking-wide text-sm md:text-base"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 400, letterSpacing: "0.08em" }}
            >
              Ladd & Co.
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#2a2a27]/70 hover:text-[#2a2a27] text-xs tracking-widest uppercase transition-colors duration-200"
                style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 400 }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-[#2a2a27]/70 hover:text-[#2a2a27] text-xs tracking-widest uppercase transition-colors duration-200"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 400 }}
            >
              Client Login
            </a>
          </nav>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#2a2a27] p-1 -mr-1"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* CTA strip below header */}
        <div className="border-t border-[#2a2a27]/10 px-5 md:px-8 lg:px-12 py-2.5 flex items-center gap-3 bg-[#f5f2ed]">
          <span className="w-2 h-2 rounded-full bg-[#c0513a] flex-shrink-0" aria-hidden="true" />
          <a
            href="#introduction"
            className="text-xs tracking-wider text-[#2a2a27]/80 hover:text-[#2a2a27] transition-colors duration-200 flex items-center gap-2"
            style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
          >
            Request an Introduction
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden transition-all duration-300",
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        style={{ backgroundColor: "#c8cdb8" }}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex flex-col h-full pt-28 px-8 pb-10">
          <p
            className="text-[#2a2a27]/50 text-[10px] tracking-[0.2em] uppercase mb-8"
            style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
          >
            Firm
          </p>
          <nav className="flex flex-col gap-6 mb-12" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "text-[#2a2a27] text-2xl transition-all duration-300",
                  isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
                style={{
                  fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)",
                  fontWeight: 400,
                  transitionDelay: `${i * 60}ms`,
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p
            className="text-[#2a2a27]/50 text-[10px] tracking-[0.2em] uppercase mb-6"
            style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
          >
            Contact
          </p>
          <a
            href="mailto:office@laddco.com"
            className="text-[#2a2a27] text-lg mb-12 hover:text-[#2a2a27]/70 transition-colors"
            style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
          >
            office@laddco.com
          </a>

          <div className="mt-auto border-t border-[#2a2a27]/20 pt-8">
            <a
              href="#login"
              className="text-[#2a2a27]/70 text-[10px] tracking-[0.25em] uppercase"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Client Login
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
