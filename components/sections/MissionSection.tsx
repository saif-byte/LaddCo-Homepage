export function MissionSection() {
  return (
    <section
      id="about"
      className="bg-[var(--color-sage-bg)] py-20 md:py-28 relative"
    >
      {/* Vertical section label */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:block">
        <span className="writing-vertical label text-stone-600/50 tracking-widest rotate-180">
          01 / Philosophy
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left — main statement */}
          <div>
            <p className="font-serif text-2xl md:text-3xl lg:text-[2rem] text-[var(--color-charcoal)]
                          leading-[1.35] font-light">
              We operate as an extension of our clients&apos; interests —{" "}
              <span className="italic">advising, coordinating,</span> and{" "}
              <span className="italic">executing</span> where the complexity demands
              a single, trusted point of contact.
            </p>

            <div className="mt-8 flex items-start gap-4">
              <div className="w-px h-12 bg-stone-500/40 mt-1 shrink-0" />
              <p className="text-sm text-stone-600 leading-relaxed">
                Whilst Ladd &amp; Co. was founded to practice the informed, coordinated
                stewardship of complex interests, it is really organised around one
                overriding priority — relationships built on performance.
              </p>
            </div>
          </div>

          {/* Right — supporting copy */}
          <div className="space-y-5">
            <p className="text-sm text-stone-600 leading-relaxed">
              The firm was created for those who operate across multiple jurisdictions, asset
              classes, and institutions, and who require a partner with the authority to act and
              the network to deliver.
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              We hold no public mandates and maintain no institutional conflicts. Our
              commitment is to the principal alone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
