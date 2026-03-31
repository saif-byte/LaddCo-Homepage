import Image from "next/image";

export function AdvisorySection() {
  return (
    <section
      id="advisory"
      className="bg-[var(--color-warm-white)] py-20 md:py-32 relative overflow-hidden"
    >
      {/* Vertical section label */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:block">
        <span className="writing-vertical label text-stone-400/60 tracking-widest rotate-180">
          Why the firm
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Image with sculpture */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main sculpture image */}
              <div className="aspect-[3/4] bg-stone-200 overflow-hidden relative">
                <div
                  className="absolute inset-0 bg-gradient-to-br from-stone-400 via-stone-300 to-stone-500
                                flex items-center justify-center"
                >
                  {/* Abstract leaning pillar sculpture */}
                  <Image
                    src="image-2.png"
                    alt="Abstract sculpture"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Floating accent number */}
              <div className="absolute -left-4 top-8 bg-[var(--color-charcoal)] px-3 py-2">
                <span className="label text-white/60">02</span>
              </div>
            </div>
          </div>

          {/* Right — content */}
          <div className="order-1 lg:order-2">
            <p className="label text-stone-400 mb-6">Why the firm</p>

            <h2
              className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[var(--color-charcoal)]
                           leading-[1.15] mb-10"
            >
              We advise where the stakes are highest and the margin for error is
              smallest.
            </h2>

            <div className="space-y-6 text-sm text-stone-600 leading-relaxed">
              <p>
                Our principals are individuals and families with significant
                complex interests that cross national, structural, and
                institutional lines. Our work requires the synthesis of
                knowledge across — and often in spite of — conventional
                institutional and professional boundaries.
              </p>
              <p>
                We manage assets, ideas and relationships across domains, acting
                as a trusted counterpart. We have developed a global presence —
                in the capitals that matter for our clients&apos; asset classes
                — from which we direct, manage and deploy significant
                principals&apos; capital, often across multiple industries and
                jurisdictions.
              </p>
              <p>
                We bring to clients a genuine institutional knowledge and
                relationships in those areas in which they invest, from asset
                classes to global markets. We co-invest across transactions with
                our network of capital partners, structuring and delivering high
                conviction risk.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
