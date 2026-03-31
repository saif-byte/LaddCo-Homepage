import { cn } from "@/lib/utils";

const FOOTER_LINKS = {
  firm: ["About", "Services", "Clients", "Industries", "Presence"],
  services: [
    "Capital Placement",
    "Co-Investment & Syndication",
    "Debt Recovery & Asset Tracing",
    "Real Estate & Asset Structuring",
    "Mergers & Acquisitions",
    "International Tax & Structuring",
    "Dispute Resolution",
    "Family Governance",
    "Equity & Trusts",
    "Regulatory & Compliance",
  ],
  industries: [
    "Natural Resources",
    "Financial Services",
    "Private Equity & Venture Capital",
    "Sovereign Wealth & Family Offices",
    "Technology",
    "Real Estate",
  ],
};

const OFFICES = [
  { city: "New York, New York", primary: true },
  { city: "Palm Beach, Florida", primary: true },
  { city: "George Town", primary: false },
  { city: "London", primary: true },
  { city: "Zurich", primary: false },
  { city: "Dubai", primary: true },
  { city: "Singapore", primary: false },
  { city: "Hong Kong", primary: false },
  { city: "Sydney, New South Wales", primary: false },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-[#1c1c18] text-[#f5f2ed]"
      aria-label="Site footer"
    >
      {/* Top CTA Banner */}
      <div className="border-b border-[#f5f2ed]/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-5 flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c0513a]" aria-hidden="true" />
          <a
            href="#introduction"
            className="text-[10px] tracking-[0.2em] uppercase text-[#f5f2ed]/60 hover:text-[#f5f2ed] transition-colors duration-200"
            style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
          >
            Request an Introduction
          </a>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 md:gap-12">
          {/* Logo + Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="inline-block mb-6" aria-label="Ladd & Co. home">
              <span
                className="text-[#f5f2ed] text-sm tracking-[0.1em]"
                style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
              >
                Ladd & Co.
              </span>
            </a>
            <p
              className="text-[#f5f2ed]/40 text-xs leading-relaxed max-w-[200px]"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Advisory and execution for families, principals, and private institutions.
            </p>
          </div>

          {/* Firm Links */}
          <div>
            <p
              className="text-[#f5f2ed]/30 text-[10px] tracking-[0.2em] uppercase mb-5"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Firm
            </p>
            <ul className="flex flex-col gap-3" role="list">
              {FOOTER_LINKS.firm.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-[#f5f2ed]/60 hover:text-[#f5f2ed] text-xs transition-colors duration-200 tracking-wide"
                    style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <p
              className="text-[#f5f2ed]/30 text-[10px] tracking-[0.2em] uppercase mb-5"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Services
            </p>
            <ul className="flex flex-col gap-3" role="list">
              {FOOTER_LINKS.services.slice(0, 6).map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    className="text-[#f5f2ed]/60 hover:text-[#f5f2ed] text-xs transition-colors duration-200 tracking-wide"
                    style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Presence */}
          <div className="col-span-2 md:col-span-1">
            <p
              className="text-[#f5f2ed]/30 text-[10px] tracking-[0.2em] uppercase mb-5"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Presence
            </p>
            <ul className="flex flex-col gap-3" role="list">
              {OFFICES.slice(0, 6).map((office) => (
                <li key={office.city}>
                  <span
                    className={cn(
                      "text-xs tracking-wide",
                      office.primary ? "text-[#f5f2ed]/60" : "text-[#f5f2ed]/35"
                    )}
                    style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
                  >
                    {office.city}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#f5f2ed]/8">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p
            className="text-[#f5f2ed]/25 text-[10px] tracking-wide"
            style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
          >
            © {year} Ladd & Co. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#"
              className="text-[#f5f2ed]/25 hover:text-[#f5f2ed]/60 text-[10px] tracking-widest uppercase transition-colors duration-200"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-[#f5f2ed]/25 hover:text-[#f5f2ed]/60 text-[10px] tracking-widest uppercase transition-colors duration-200"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
