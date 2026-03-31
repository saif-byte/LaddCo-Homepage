import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-[var(--color-warm-white)] pt-14 relative overflow-hidden"
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16">
        {/* Request intro bar — matches design's top accent strip */}
        <div className="flex items-center gap-3 py-3 border-b border-stone-200 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
          <a
            href="#intro"
            className="flex items-center gap-1.5 text-[0.6875rem] tracking-widest uppercase
                       text-[var(--color-charcoal)] hover:text-[var(--color-accent)] transition-colors group"
          >
            Request an Introduction
            <ArrowRight
              size={11}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Main hero grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 pt-16 pb-20 lg:pt-20 lg:pb-28">
          {/* Left — headline */}
          <div className="flex flex-col justify-center">
            <h1
              className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem]
                         text-[var(--color-charcoal)] leading-[1.1] animate-fade-up"
            >
              Advisory and execution for{" "}
              <em className="not-italic font-light italic">
                families, principals,
              </em>{" "}
              and{" "}
              <em className="not-italic font-light italic">
                private institutions
              </em>{" "}
              with interests that demand discretion.
            </h1>

            <p className="mt-8 text-sm text-stone-500 leading-relaxed max-w-md animate-fade-up delay-200">
              Ladd &amp; Co. was founded to practice the informed, coordinated
              stewardship of complex interests, and the development of sensitive
              relationships over time.
            </p>

            <div className="mt-12 flex items-center gap-8 animate-fade-up delay-300">
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-[0.6875rem] tracking-widest uppercase
                           text-[var(--color-charcoal)] border-b border-[var(--color-charcoal)]
                           pb-1 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]
                           transition-colors group"
              >
                Learn more
                <ArrowRight
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* Right — sculpture image placeholder */}
          <div className="relative animate-fade-up delay-200">
            <div
              className="aspect-[4/5] lg:aspect-auto lg:h-[520px] bg-stone-200 overflow-hidden
                         relative group"
            >
              <Image
                src="image-1.png"
                alt="Abstract sculpture"
                fill
                className="object-cover"
                priority
              />
              {/* Overlay caption */}
              <div className="absolute bottom-0 right-0 p-4">
                <span className="label text-white/60 bg-black/20 px-2 py-1">
                  01 / 03
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
