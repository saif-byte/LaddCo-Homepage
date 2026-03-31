import { ArrowRight } from "lucide-react";

export function DiscretionSection() {
  return (
    <section className="bg-[var(--color-sage-bg)] py-20 md:py-28 relative overflow-hidden">
      {/* Subtle diagonal overlay */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 40px,
            #000 40px,
            #000 41px
          )`
        }}
      />

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-end">
          {/* Left — big quote statement */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.5rem] xl:text-[3rem]
                           text-[var(--color-charcoal)] leading-[1.2] italic font-light">
              Discretion is not a policy. It is the nature of the work.
            </h2>

            <a
              href="#intro"
              className="inline-flex items-center gap-2 mt-10 text-[0.6875rem] tracking-widest
                         uppercase text-[var(--color-accent)] border-b border-[var(--color-accent)]
                         pb-1 hover:opacity-70 transition-opacity group"
            >
              Request an Introduction
              <ArrowRight
                size={12}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Right — supporting text */}
          <div className="space-y-5">
            <p className="text-sm text-stone-600 leading-relaxed">
              In our practice, we act for those at the very highest levels of private wealth,
              institutional management, and sovereign mandates. Our clients are not looking
              for publicity or recognition — they are seeking execution.
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              We do not publish client names, engagement details, or transactional records.
              Our work with any principal remains entirely confidential, and our relationships
              are built on the understanding that this is non-negotiable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
