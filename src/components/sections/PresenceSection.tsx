interface Office {
  city: string;
  region: string;
  type: "primary" | "secondary";
}

const OFFICES: Office[] = [
  { city: "New York", region: "New York", type: "primary" },
  { city: "Palm Beach", region: "Florida", type: "primary" },
  { city: "George Town", region: "Cayman Islands", type: "secondary" },
  { city: "London", region: "United Kingdom", type: "primary" },
  { city: "Zurich", region: "Switzerland", type: "secondary" },
  { city: "Dubai", region: "UAE", type: "primary" },
  { city: "Singapore", region: "Singapore", type: "secondary" },
  { city: "Hong Kong", region: "SAR", type: "secondary" },
  { city: "Sydney", region: "New South Wales", type: "primary" },
];

export function PresenceSection() {
  return (
    <section
      id="presence"
      className="px-5 md:px-10 lg:px-16 py-20 md:py-28 bg-[#f5f2ed]"
      aria-label="Global presence"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-14 md:mb-16 border-b border-[#2a2a27]/10 pb-8">
          <p
            className="text-[#2a2a27]/40 text-[10px] tracking-[0.25em] uppercase mb-4"
            style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
          >
            Presence
          </p>
          <h2
            className="text-[2rem] md:text-[2.5rem] leading-tight text-[#2a2a27]"
            style={{
              fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
              fontWeight: 400,
            }}
          >
            Present
          </h2>
        </div>

        {/* Offices grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-8">
          {OFFICES.map((office) => (
            <div
              key={office.city}
              className="group cursor-default"
            >
              <p
                className="text-[#2a2a27] text-sm mb-0.5 transition-colors duration-200 group-hover:text-[#c0513a]"
                style={{
                  fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
                  fontWeight: 400,
                  fontStyle: office.type === "primary" ? "normal" : "italic",
                }}
              >
                {office.city}
              </p>
              <p
                className="text-[#2a2a27]/40 text-[11px]"
                style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
              >
                {office.region}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
