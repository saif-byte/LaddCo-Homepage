export function IntroSection() {
  return (
    <section
      id="about"
      className="bg-[#c8cdb8] px-5 md:px-10 lg:px-16 py-16 md:py-20 lg:py-24"
      aria-label="About Ladd & Co."
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 md:gap-16 items-start">
          {/* Primary statement */}
          <div>
            <p
              className="text-[1.35rem] md:text-[1.65rem] lg:text-[1.85rem] text-[#2a2a27] leading-[1.45]"
              style={{
                fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
                fontWeight: 400,
              }}
            >
              We operate as an extension of our clients&rsquo; interests —{" "}
              <em>advising, coordinating, and executing</em> where the complexity
              demands a single, trusted point of contact.
            </p>
          </div>

          {/* Supporting text */}
          <div className="lg:pt-2">
            <p
              className="text-[#2a2a27]/65 text-sm leading-loose mb-4"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
            >
              Which is to say: we don't advise from the sidelines. We sit at the table with our clients across jurisdictions, institutions, and time zones to ensure that their interests are not just represented, but advanced.
            </p>
            <p
              className="text-[#2a2a27]/65 text-sm leading-loose"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
            >
              Our work spans advisory mandates and execution — with the discretion, judgment, and institutional relationships that define genuine impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
