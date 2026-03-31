"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Clients", href: "#clients" },
  { label: "Industries", href: "#industries" },
  { label: "Presence", href: "#presence" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[var(--color-warm-white)]/95 backdrop-blur-sm border-b border-stone-200/60"
            : "bg-transparent",
        )}
      >
        <div className="flex items-center justify-between px-5 md:px-8 h-14">
          {/* Logo mark */}
          <a
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Ladd & Co. home"
          >
            <Image
              src="/logo.png"
              alt="Ladd & Co."
              width={80}
              height={40}
              className="h-16 w-auto object-contain transition-opacity group-hover:opacity-70"
              priority
            />
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="label hover-underline text-[var(--color-charcoal)] hover:text-[var(--color-charcoal)]
                           transition-opacity hover:opacity-60"
              >
                {item.label}
              </a>
            ))}
            <div className="w-px h-4 bg-stone-300 mx-1" />
            <a
              href="#login"
              className="label hover-underline text-[var(--color-charcoal)] opacity-50 hover:opacity-80"
            >
              Client Login
            </a>
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#intro"
              className="hidden md:inline-flex items-center gap-2 text-[0.6875rem] tracking-widest
                         uppercase text-[var(--color-charcoal)] hover:text-[var(--color-accent)]
                         transition-colors duration-300 group"
            >
              Request an Introduction
              <ArrowRight
                size={12}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] group"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={cn(
                  "block w-5 h-px bg-[var(--color-charcoal)] transition-all duration-300",
                  menuOpen && "rotate-45 translate-y-[6px]",
                )}
              />
              <span
                className={cn(
                  "block w-5 h-px bg-[var(--color-charcoal)] transition-all duration-300",
                  menuOpen && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "block w-5 h-px bg-[var(--color-charcoal)] transition-all duration-300",
                  menuOpen && "-rotate-45 -translate-y-[6px]",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-opacity duration-500",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile menu panel */}
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-40 lg:hidden bg-[var(--color-sage-bg)]",
          "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "pt-14 pb-12 px-8",
          menuOpen ? "translate-y-0" : "-translate-y-full",
        )}
        aria-hidden={!menuOpen}
      >
        {/* Request intro link */}
        <a
          href="#intro"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 py-3 mb-6 border-b border-sage-dark/30
                     text-[var(--color-charcoal)] group"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
          <span className="text-sm">Request an Introduction</span>
          <ArrowRight
            size={14}
            className="ml-auto transition-transform group-hover:translate-x-1"
          />
        </a>

        {/* Firm section */}
        <p className="label mb-5 opacity-60">Firm</p>
        <nav className="flex flex-col gap-6 mb-10" aria-label="Mobile primary">
          {navItems.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "font-serif text-3xl text-[var(--color-charcoal)] hover-underline",
                "transition-opacity hover:opacity-60",
                menuOpen ? "animate-slide-down" : "",
              )}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Contact section */}
        <p className="label mb-3 opacity-60">Contact</p>
        <a
          href="mailto:office@laddco.com"
          className="text-sm text-[var(--color-charcoal)] hover-underline hover:opacity-60"
        >
          office@laddco.com
        </a>

        <div className="mt-8 pt-8 border-t border-stone-300/40">
          <a
            href="#login"
            className="label text-[var(--color-charcoal)] opacity-50 hover:opacity-80 tracking-widest"
          >
            Client Login
          </a>
        </div>
      </div>
    </>
  );
}
