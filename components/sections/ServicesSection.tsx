import { cn } from "@/lib/utils";
import Image from "next/image";

interface Service {
  id: string;
  title: string;
  description: string;
}

const primaryServices: Service[] = [
  {
    id: "I",
    title: "Capital Allocation & Investment Advisory",
    description:
      "Advising on the structure, deployment, and stewardship of capital across asset classes, jurisdictions, and risk profiles. We work alongside investment managers and deal sponsors to deliver access and governance.",
  },
  {
    id: "II",
    title: "Mergers, Acquisitions & Corporate Finance",
    description:
      "Buy-side and sell-side support for families, founder-owners, and institutional mandates. We support origination, diligence, negotiation, and integration across public and private markets.",
  },
  {
    id: "III",
    title: "Co-investment & Syndication",
    description:
      "Structuring and facilitating co-investment across our principal network. Deal distribution with qualified institutional buyers and sophisticated investors.",
  },
  {
    id: "IV",
    title: "International Tax & Structuring",
    description:
      "Coordinating tax and legal counsel across jurisdictions to structure assets, entities, and flows in the most efficient manner, without sacrificing discretion or compliance.",
  },
];

const supportingServices = [
  {
    title: "Debt Recovery & Asset Tracing",
    description:
      "Pursuing recovery through legal, investigative, and enforcement channels on behalf of creditors and asset owners.",
  },
  {
    title: "Dispute Resolution",
    description:
      "Strategy and counsel in commercial arbitration, litigation strategy, and expert dispute management.",
  },
  {
    title: "Family Governance",
    description:
      "Designing and maintaining governance frameworks that preserve family cohesion, communicate intent, and provide for succession.",
  },
  {
    title: "Real Estate & Asset Structuring",
    description:
      "Acquisition, management, and disposition support for global real estate and alternative assets.",
  },
  {
    title: "Equity & Treasury",
    description:
      "Coordination of listed and unlisted equity management, hedging, and treasury functions across currencies and entities.",
  },
  {
    title: "Regulatory & Compliance",
    description:
      "Coverage across regulated markets globally, with relationships at regulatory bodies in key jurisdictions.",
  },
];

function ServiceCard({ service }: { service: Service }) {
  return (
    <div
      className="group border-b border-stone-200 py-8 grid grid-cols-[3rem_1fr] gap-6
                    hover:border-stone-400 transition-colors duration-300 cursor-default"
    >
      <div>
        <span className="label text-stone-400 group-hover:text-[var(--color-accent)] transition-colors">
          {service.id}
        </span>
      </div>
      <div>
        <h3
          className="font-serif text-xl text-[var(--color-charcoal)] mb-2 group-hover:text-[var(--color-accent)]
                       transition-colors duration-300"
        >
          {service.title}
        </h3>
        <p className="text-sm text-stone-500 leading-relaxed max-w-lg">
          {service.description}
        </p>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[var(--color-cream)] py-20 md:py-32 relative"
    >
      <div className="absolute left-6 top-32 hidden xl:block">
        <span className="writing-vertical label text-stone-400/60 tracking-widest rotate-180">
          02 / Services
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <p className="label text-stone-400 mb-5">Services</p>
            <h2
              className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[var(--color-charcoal)]
                           leading-[1.15]"
            >
              Advisory &amp; Execution
            </h2>
          </div>
          <div className="lg:text-right">
            {/* Sculpture image — right aligned */}
            <div className="w-full max-w-sm lg:ml-auto aspect-[4/3] bg-stone-300 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tl from-stone-400 to-stone-200 flex items-center justify-center">
                <Image
                  src="image-3.png"
                  alt="Abstract sculpture"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Primary services list */}
        <div className="mb-16 border-t border-stone-200">
          {primaryServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Supporting services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {supportingServices.map((service) => (
            <div key={service.title} className="group cursor-default">
              <h3
                className="text-sm font-medium text-[var(--color-charcoal)] mb-2
                             group-hover:text-[var(--color-accent)] transition-colors"
              >
                {service.title}
              </h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
