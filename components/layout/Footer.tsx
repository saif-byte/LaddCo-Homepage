import { cn } from "@/lib/utils";

const services = [
  "Capital Allocation & Investment Advisory",
  "Mergers, Acquisitions & Corporate Finance",
  "Co-investment & Syndication",
  "International Tax & Structuring",
  "Debt Recovery & Asset Tracing",
  "Dispute Resolution",
  "Family Governance",
  "Real Estate & Asset Structuring",
  "Equity & Treasury",
  "Regulatory & Compliance",
];

const industries = [
  "Middle East & Finance",
  "New Markets & Development",
  "Energy & Natural Resources",
  "Financial Services",
  "Healthcare & Life Sciences",
  "Consumer & Retail Goods",
  "Government & Legal Sectors",
  "Private Equity & Venture Capital",
  "Agriculture & Commodities",
  "Automotive & Infrastructure",
  "Technology & Digital Assets",
];

const presenceLocations = [
  { city: "New York, New York", primary: true },
  { city: "Palm Beach, Florida", primary: true },
  { city: "George Town", primary: true },
  { city: "London", primary: false },
  { city: "Zurich", primary: false },
  { city: "Dubai", primary: false },
  { city: "Singapore", primary: false },
  { city: "Hong Kong", primary: false },
  { city: "Sydney, New South Wales", primary: false },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-charcoal)] text-[var(--color-cream)]">
      {/* Top footer — columns */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl mb-4 text-white/90">Ladd &amp; Co.</p>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Advisory and execution for families, principals, and private institutions
              with interests that demand discretion.
            </p>
            <div className="flex gap-3 mt-8">
              <a
                href="https://x.com"
                aria-label="X (Twitter)"
                className="w-7 h-7 border border-white/20 flex items-center justify-center
                           text-white/50 hover:text-white hover:border-white/50 transition-colors text-xs"
              >
                𝕏
              </a>
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="w-7 h-7 border border-white/20 flex items-center justify-center
                           text-white/50 hover:text-white hover:border-white/50 transition-colors text-xs"
              >
                in
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="label text-white/40 mb-6">Services</p>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-white/60 hover:text-white transition-colors hover-underline"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <p className="label text-white/40 mb-6">Industries</p>
            <ul className="space-y-2.5">
              {industries.slice(0, 7).map((ind) => (
                <li key={ind}>
                  <a
                    href="#industries"
                    className="text-sm text-white/60 hover:text-white transition-colors hover-underline"
                  >
                    {ind}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Presence */}
          <div>
            <p className="label text-white/40 mb-6">Presence</p>
            <ul className="space-y-2.5">
              {presenceLocations.map(({ city, primary }) => (
                <li key={city}>
                  <span
                    className={cn(
                      "text-sm transition-colors",
                      primary ? "text-white/80" : "text-white/40"
                    )}
                  >
                    {city}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-8 md:px-12 lg:px-16 py-5">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Ladd &amp; Co. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Terms of Use
            </a>
            <a
              href="#intro"
              className="text-xs text-[var(--color-accent)] hover:opacity-80 transition-opacity"
            >
              Request an Introduction →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
