import Image from "next/image";

const CLIENT_TYPES_LEFT = [
  "Ultra High Net Worth Individuals & Families",
  "Single & Multi Family Offices",
  "Private Holding Companies",
];

const CLIENT_TYPES_RIGHT = [
  "Institutional & Stewardholders",
  "Private Equity & Venture Principals",
  "Family Owned Enterprises",
];

export function ClientsSection() {
  return (
    <section
      id="clients"
      className="px-5 md:px-10 lg:px-16 py-20 md:py-28 lg:py-36 bg-[#f5f2ed]"
      aria-label="Our clients"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-[#d0d5c5] order-2 lg:order-1">
            <Image
              src="https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&q=80&auto=format&fit=crop&crop=center"
              alt="Abstract sculptural columns in light — representing clients of substance"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale"
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p
              className="text-[#2a2a27]/40 text-[10px] tracking-[0.25em] uppercase mb-8"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              We Are Served
            </p>

            <h2
              className="text-[1.75rem] md:text-[2.25rem] lg:text-[2.5rem] leading-[1.2] text-[#2a2a27] mb-10 text-balance"
              style={{
                fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
                fontWeight: 400,
              }}
            >
              Our clients are{" "}
              <em>
                entrepreneurs, principals, and multi-generational families managing significant private wealth across multiple jurisdictions.
              </em>
            </h2>

            <p
              className="text-[#2a2a27]/55 text-sm leading-loose mb-10 max-w-[460px]"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
            >
              Every house creates unique structures, situations and preferences based on family history, culture and professionals from multiple countries and backgrounds. We are built for this environment.
            </p>

            {/* Client type grid */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-[#2a2a27]/12 pt-10">
              <ul className="flex flex-col gap-4" role="list">
                {CLIENT_TYPES_LEFT.map((type) => (
                  <li
                    key={type}
                    className="flex items-start gap-3 text-xs text-[#2a2a27]/65 leading-relaxed"
                    style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
                  >
                    <span className="w-5 h-px bg-[#2a2a27]/30 mt-2 flex-shrink-0" aria-hidden="true" />
                    {type}
                  </li>
                ))}
              </ul>
              <ul className="flex flex-col gap-4" role="list">
                {CLIENT_TYPES_RIGHT.map((type) => (
                  <li
                    key={type}
                    className="flex items-start gap-3 text-xs text-[#2a2a27]/65 leading-relaxed"
                    style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
                  >
                    <span className="w-5 h-px bg-[#2a2a27]/30 mt-2 flex-shrink-0" aria-hidden="true" />
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
