import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="pt-[7.5rem] md:pt-[8rem] pb-16 md:pb-24 lg:pb-32 px-5 md:px-10 lg:px-16 bg-[#f5f2ed]"
      aria-label="Hero"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_420px] gap-8 md:gap-12 items-start">
          {/* Headline */}
          <div className="order-2 lg:order-1">
            <h1
              className="text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem] leading-[1.1] text-[#2a2a27] mb-8 text-balance animate-fade-up"
              style={{
                fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
                fontWeight: 400,
              }}
            >
              Advisory and execution for{" "}
              <em>families, principals, and private institutions</em>{" "}
              with interests that demand discretion.
            </h1>
            <p
              className="text-[#2a2a27]/60 text-sm md:text-base leading-relaxed max-w-[480px] animate-fade-up delay-200"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
            >
              Ladd & Co. was founded to practice the informed, coordinated management of complex interests, and the development of creative solutions across multiple time zones.
            </p>
          </div>

          {/* Sculpture image */}
          <div className="order-1 lg:order-2 animate-fade-in delay-300">
            <div className="relative w-full aspect-[3/4] lg:aspect-[5/6] overflow-hidden bg-[#d0d5c5]">
              <Image
                src="https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=840&q=85&auto=format&fit=crop"
                alt="Abstract sculptural form in concrete"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
