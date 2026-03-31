const industries = [
  { label: "Middle East & Finance", col: 1 },
  { label: "New Markets & Development", col: 1 },
  { label: "Energy & Natural Resources", col: 1 },
  { label: "Financial Services", col: 1 },
  { label: "Healthcare & Life Sciences", col: 2 },
  { label: "Consumer & Retail Goods", col: 2 },
  { label: "Government & Legal Sectors", col: 2 },
  { label: "Private Equity & Venture Capital", col: 2 },
  { label: "Agriculture & Commodities", col: 3 },
  { label: "Automotive & Infrastructure", col: 3 },
  { label: "Technology & Digital Assets", col: 3 },
];

export function IndustriesSection() {
  const col1 = industries.filter((i) => i.col === 1);
  const col2 = industries.filter((i) => i.col === 2);
  const col3 = industries.filter((i) => i.col === 3);

  return (
    <section
      id="industries"
      className="bg-[var(--color-cream)] py-20 md:py-32 relative"
    >
      <div className="absolute left-6 top-32 hidden xl:block">
        <span className="writing-vertical label text-stone-400/60 tracking-widest rotate-180">
          04 / Industries
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16">
        <div className="mb-14">
          <p className="label text-stone-400 mb-5">Industries</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-charcoal)] leading-[1.15] max-w-xl">
            Sector expertise built across a generation of practice.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {[col1, col2, col3].map((col, colIdx) => (
            <div key={colIdx} className="space-y-4">
              {col.map(({ label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 group cursor-default py-1
                             border-b border-stone-200 hover:border-stone-400 transition-colors"
                >
                  <span className="w-1 h-1 rounded-full bg-stone-400 group-hover:bg-[var(--color-accent)]
                                   transition-colors shrink-0" />
                  <span className="text-sm text-[var(--color-charcoal)] group-hover:text-[var(--color-accent)]
                                   transition-colors">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          ))}

          {/* 4th column — industry image */}
          <div className="aspect-[3/4] sm:aspect-auto sm:min-h-[280px] bg-stone-300 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-b from-stone-200 to-stone-500 flex items-center justify-center">
              <svg viewBox="0 0 200 280" className="w-2/3 h-2/3 opacity-20" fill="none">
                <rect x="20" y="20" width="160" height="5" fill="#666" />
                <rect x="40" y="40" width="4" height="200" fill="#777" />
                <rect x="80" y="60" width="4" height="180" fill="#777" />
                <rect x="120" y="40" width="4" height="200" fill="#777" />
                <rect x="160" y="20" width="4" height="220" fill="#777" />
                <rect x="20" y="245" width="160" height="5" fill="#666" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
