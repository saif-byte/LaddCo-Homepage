import Image from "next/image";
import { cn } from "@/lib/utils";

interface Service {
  number: string;
  title: string;
  description: string;
}

const PRIMARY_SERVICES: Service[] = [
  {
    number: "I",
    title: "Capital Placement & Investment Advisory",
    description:
      "Sourcing private investment opportunities that match risk appetite and return requirements across geographies and asset classes.",
  },
  {
    number: "II",
    title: "Co-Investment & Syndication",
    description:
      "Structuring co-investment participation and syndication vehicles for single-asset or portfolio deals.",
  },
  {
    number: "III",
    title: "Mergers, Acquisitions & Corporate Finance",
    description:
      "Buy and sell-side advisory for the principal or family-owned business — with genuine ownership of the outcome.",
  },
  {
    number: "IV",
    title: "International Tax & Structuring",
    description:
      "Connecting the right international specialists to advise on filing obligations, residency questions, and cross-border structuring.",
  },
];

const SECONDARY_SERVICES: string[] = [
  "Debt Recovery & Asset Tracing",
  "Dispute Resolution",
  "Family Governance",
  "Real Estate & Asset Structuring",
  "Equity & Trusts",
  "Regulatory & Compliance",
];

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group border-t border-[#2a2a27]/12 pt-6 pb-6 hover:border-[#2a2a27]/30 transition-colors duration-300">
      <div className="flex gap-5">
        <span
          className="text-[#2a2a27]/25 text-[10px] tracking-widest mt-1 flex-shrink-0 w-5"
          style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
          aria-hidden="true"
        >
          {service.number}
        </span>
        <div>
          <h3
            className="text-[#2a2a27] text-sm md:text-base mb-2 group-hover:text-[#c0513a] transition-colors duration-300"
            style={{
              fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
              fontWeight: 400,
            }}
          >
            {service.title}
          </h3>
          <p
            className="text-[#2a2a27]/55 text-xs leading-loose"
            style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
          >
            {service.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="px-5 md:px-10 lg:px-16 py-20 md:py-28 bg-[#f5f2ed]"
      aria-label="Services"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-14 md:mb-20 items-end">
          <div>
            <p
              className="text-[#2a2a27]/40 text-[10px] tracking-[0.25em] uppercase mb-6"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Services
            </p>
            <h2
              className="text-[2.5rem] md:text-[3rem] lg:text-[3.25rem] leading-[1.1] text-[#2a2a27]"
              style={{
                fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
                fontWeight: 400,
              }}
            >
              Advisory
              <br />& Execution
            </h2>
          </div>
          <div className="lg:max-w-[380px] lg:ml-auto">
            <p
              className="text-[#2a2a27]/55 text-sm leading-loose"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
            >
              Our services span the full lifecycle of a principal&rsquo;s financial and institutional life — from capital deployment to governance and structuring.
            </p>
          </div>
        </div>

        {/* Services Grid + Image */}
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 md:gap-16 mb-14">
          {/* Primary Services */}
          <div>
            {PRIMARY_SERVICES.map((service) => (
              <ServiceCard key={service.number} service={service} />
            ))}
          </div>

          {/* Image */}
          <div className="relative aspect-[4/5] lg:aspect-auto overflow-hidden bg-[#d0d5c5]">
            <Image
              src="https://images.unsplash.com/photo-1565118531796-763e5082d113?w=800&q=80&auto=format&fit=crop&crop=center"
              alt="Architectural columns — precision and form"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale"
            />
          </div>
        </div>

        {/* Secondary Services Grid */}
        <div
          className="border-t border-[#2a2a27]/12 pt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-4"
        >
          {SECONDARY_SERVICES.map((service) => (
            <div key={service}>
              <p
                className="text-[#2a2a27]/60 text-xs leading-relaxed hover:text-[#2a2a27] transition-colors duration-200 cursor-default"
                style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
              >
                {service}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
