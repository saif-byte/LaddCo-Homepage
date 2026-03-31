interface Location {
  city: string;
  country: string;
  address?: string;
  primary: boolean;
}

const locations: Location[] = [
  { city: "New York", country: "New York", address: "Park Avenue", primary: true },
  { city: "Palm Beach", country: "Florida", address: "Worth Avenue", primary: true },
  { city: "George Town", country: "Cayman Islands", primary: true },
  { city: "London", country: "United Kingdom", primary: false },
  { city: "Zurich", country: "Switzerland", primary: false },
  { city: "Dubai", country: "United Arab Emirates", primary: false },
  { city: "Singapore", country: "Singapore", primary: false },
  { city: "Hong Kong", country: "SAR China", primary: false },
  { city: "Sydney", country: "New South Wales", primary: false },
];

export function PresenceSection() {
  const primary = locations.filter((l) => l.primary);
  const secondary = locations.filter((l) => !l.primary);

  return (
    <section
      id="presence"
      className="bg-[var(--color-warm-white)] py-20 md:py-32 relative"
    >
      <div className="absolute left-6 top-32 hidden xl:block">
        <span className="writing-vertical label text-stone-400/60 tracking-widest rotate-180">
          05 / Presence
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16">
        <div className="mb-14">
          <p className="label text-stone-400 mb-5">Presence</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-charcoal)] leading-[1.15] max-w-xl">
            Operating across the capitals that matter for our clients&apos; interests.
          </h2>
        </div>

        {/* Primary offices */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-stone-200 mb-12">
          {primary.map((loc) => (
            <div
              key={loc.city}
              className="border-b sm:border-b-0 sm:border-r border-stone-200 last:border-r-0
                         py-8 sm:py-10 pr-0 sm:pr-8 last:pr-0 group"
            >
              <p className="font-serif text-xl text-[var(--color-charcoal)] mb-1">
                {loc.city}, {loc.country}
              </p>
              {loc.address && (
                <p className="text-xs text-stone-400 mb-4">{loc.address}</p>
              )}
              <span className="label text-[var(--color-accent)]">Principal Office</span>
            </div>
          ))}
        </div>

        {/* Secondary presences */}
        <div>
          <p className="label text-stone-400 mb-6">International Coverage</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {secondary.map((loc) => (
              <div key={loc.city} className="group">
                <p className="text-sm text-[var(--color-charcoal)] mb-0.5">{loc.city}</p>
                <p className="text-xs text-stone-400">{loc.country}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
