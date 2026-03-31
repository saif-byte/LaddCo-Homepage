export function DiscretionSection() {
  return (
    <section
      className="bg-[#c8cdb8] px-5 md:px-10 lg:px-16 py-20 md:py-28 lg:py-32"
      aria-label="Our philosophy"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Quote */}
          <div>
            <blockquote>
              <p
                className="text-[1.85rem] md:text-[2.25rem] lg:text-[2.75rem] xl:text-[3rem] leading-[1.15] text-[#2a2a27] text-balance"
                style={{
                  fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
                  fontWeight: 400,
                  fontStyle: "italic",
                }}
              >
                Discretion is not a policy.
                <br />
                It&rsquo;s the nature of the work.
              </p>
            </blockquote>
          </div>

          {/* Supporting copy */}
          <div className="lg:pl-8">
            <p
              className="text-[#2a2a27]/65 text-sm leading-loose mb-6"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
            >
              We are not a business that markets engagements or manages perception. Our reputation is built exclusively through the relationships we manage and the outcomes we deliver on behalf of those who trust us.
            </p>
            <p
              className="text-[#2a2a27]/65 text-sm leading-loose mb-10"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
            >
              Our engagement model reflects this. Every relationship begins through a direct referral from a trusted introduction — and continues through demonstrated outcomes.
            </p>
            <a
              href="#introduction"
              className="inline-flex items-center gap-3 text-[#c0513a] hover:text-[#a0402c] text-xs tracking-[0.15em] uppercase transition-colors duration-200 group"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Request an Introduction
              <span
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
