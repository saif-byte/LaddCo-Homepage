const INDUSTRY_COLUMNS = [
  {
    heading: "Natural Resources & Energy",
    items: ["Mining & Extraction", "Oil & Gas", "Renewables & Carbon"],
  },
  {
    heading: "Financial Services",
    items: ["Asset Management", "Private Credit", "Insurance & Reinsurance"],
  },
  {
    heading: "Family & Natural Resources",
    items: ["Agricultural Holdings", "Forestry & Timber", "Water Rights"],
  },
  {
    heading: "Financial Services",
    items: ["Banking & Lending", "Capital Markets", "Wealth Management"],
  },
  {
    heading: "Real Estate",
    items: ["Residential & Commercial", "Hospitality & Leisure", "Infrastructure"],
  },
  {
    heading: "Private Equity & Venture",
    items: ["Growth Capital", "Buyout", "Emerging Markets"],
  },
  {
    heading: "Sovereign & Institutional",
    items: ["Government Relations", "Development Finance", "Public Policy"],
  },
  {
    heading: "Equity & Trusts",
    items: ["Trust Formation", "Family Settlements", "Cross-Border Estates"],
  },
  {
    heading: "Regulatory & Compliance",
    items: ["AML & KYC", "Licensing", "Cross-Jurisdictional"],
  },
];

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="px-5 md:px-10 lg:px-16 py-20 md:py-28 bg-[#f5f2ed]"
      aria-label="Industries"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-14 md:mb-16 border-b border-[#2a2a27]/10 pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p
              className="text-[#2a2a27]/40 text-[10px] tracking-[0.25em] uppercase mb-4"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Industries
            </p>
            <h2
              className="text-[2rem] md:text-[2.5rem] leading-tight text-[#2a2a27]"
              style={{
                fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
                fontWeight: 400,
              }}
            >
              Sectors We Serve
            </h2>
          </div>
          <p
            className="text-[#2a2a27]/50 text-xs leading-relaxed max-w-[340px]"
            style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
          >
            Our work spans the full range of industries where principal capital concentrates.
          </p>
        </div>

        {/* Industry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-10">
          {INDUSTRY_COLUMNS.map((col, i) => (
            <div key={i}>
              <p
                className="text-[#2a2a27] text-xs mb-3 leading-snug"
                style={{
                  fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)",
                  fontWeight: 500,
                }}
              >
                {col.heading}
              </p>
              <ul className="flex flex-col gap-2" role="list">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className="text-[#2a2a27]/45 text-[11px] leading-snug"
                    style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
