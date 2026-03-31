import Image from "next/image";

export function StakesSection() {
  return (
    <section
      className="px-5 md:px-10 lg:px-16 py-20 md:py-28 lg:py-36 bg-[#f5f2ed]"
      aria-label="Our Approach"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[3/4] md:aspect-[4/5] lg:aspect-[3/4] overflow-hidden bg-[#d0d5c5]">
            <Image
              src="https://images.unsplash.com/photo-1503756655340-ce0d03c5a5ab?w=900&q=80&auto=format&fit=crop&crop=center"
              alt="Large angular concrete sculpture — architectural monument"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale"
            />
          </div>

          {/* Content */}
          <div className="lg:pl-8 xl:pl-16">
            {/* Section label */}
            <p
              className="text-[#2a2a27]/40 text-[10px] tracking-[0.25em] uppercase mb-8"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              About the work
            </p>

            <h2
              className="text-[2rem] md:text-[2.5rem] lg:text-[2.75rem] leading-[1.15] text-[#2a2a27] mb-10 text-balance"
              style={{
                fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
                fontWeight: 400,
              }}
            >
              We advise where the stakes are highest and the margin for error is smallest.
            </h2>

            <div className="space-y-4 text-[#2a2a27]/65 text-sm leading-loose max-w-[520px]"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
            >
              <p>
                Our clients are individuals and families with significant material concerns that intersect across cultures, and whose interests span multiple jurisdictions at a time.
              </p>
              <p>
                We manage complexity. We do not recommend advisors from a referral network or hand clients to a junior team. Our engagements are led by senior principals — the same people clients meet — from the first conversation through execution.
              </p>
              <p>
                We are designed to project meetings in multiple locations — from board rooms to private meetings — in short periods. We are retained when families need the judgment to determine the best-fit solutions across legal, strategic, financial, and family considerations simultaneously.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
