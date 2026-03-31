import Image from "next/image";

const clientTypes = [
  { label: "Ultra High-Net-Worth Individuals & Families", primary: true },
  { label: "Institutional & Sovereign Investors", primary: true },
  { label: "Single & Multi-Family Offices", primary: true },
  { label: "Private Equity & Venture Principals", primary: true },
  { label: "Private Holding Companies", primary: true },
  { label: "Family-Owned Enterprises", primary: true },
];

export function ClientsSection() {
  return (
    <section
      id="clients"
      className="bg-[var(--color-warm-white)] py-20 md:py-32 relative overflow-hidden"
    >
      <div className="absolute left-6 top-32 hidden xl:block">
        <span className="writing-vertical label text-stone-400/60 tracking-widest rotate-180">
          03 / Who we serve
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — sculpture */}
          <div className="relative">
            <div className="aspect-[3/4] bg-stone-200 overflow-hidden relative max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-stone-300 to-stone-500 flex items-center justify-center">
                <Image
                  src="image-4.png"
                  alt="Abstract sculpture"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -right-4 bottom-16 lg:-right-8 bg-[var(--color-sage-bg)] px-4 py-3 max-w-[200px]">
              <p className="text-xs text-stone-600 leading-relaxed italic font-serif"></p>
            </div>
          </div>

          {/* Right — content */}
          <div>
            <p className="label text-stone-400 mb-5">Who we serve</p>
            <h2
              className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[var(--color-charcoal)]
                           leading-[1.15] mb-6"
            >
              Our clients are{" "}
              <em className="italic">entrepreneurs, principals,</em> and{" "}
              <em className="italic">multi-generational families</em> managing
              significant private wealth across multiple jurisdictions.
            </h2>

            <p className="text-sm text-stone-500 leading-relaxed mb-10">
              Every Ladd &amp; Co. client relationship is led by a senior
              principal of the firm. There is no junior tier to our service. We
              are not a bank, nor a law firm, nor an accounting practice —
              though we coordinate all of these and more throughout the full
              management and deployment of the principal&apos;s interests.
            </p>

            {/* Client type list */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
              {clientTypes.map(({ label }) => (
                <li key={label} className="flex items-center gap-3 group">
                  <span
                    className="w-px h-4 bg-stone-300 group-hover:bg-[var(--color-accent)]
                                   transition-colors shrink-0"
                  />
                  <span className="text-sm text-[var(--color-charcoal)]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
