export function ContactSection() {
  return (
    <section
      id="introduction"
      className="bg-[#2a2a27] px-5 md:px-10 lg:px-16 py-20 md:py-28"
      aria-label="Request an introduction"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <p
              className="text-[#f5f2ed]/35 text-[10px] tracking-[0.25em] uppercase mb-6"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
            >
              Contact
            </p>
            <h2
              className="text-[2rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] text-[#f5f2ed] mb-6 text-balance"
              style={{
                fontFamily: "var(--font-display-loaded, 'Playfair Display', Georgia, serif)",
                fontWeight: 400,
              }}
            >
              Request an Introduction
            </h2>
            <p
              className="text-[#f5f2ed]/45 text-sm leading-loose max-w-[420px]"
              style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
            >
              All engagements begin through a direct referral or a trusted introduction. We do not take cold enquiries, but we welcome the opportunity to understand your situation.
            </p>
          </div>

          <div className="lg:pl-8">
            <div className="space-y-6">
              <div>
                <p
                  className="text-[#f5f2ed]/30 text-[10px] tracking-[0.2em] uppercase mb-2"
                  style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
                >
                  Email
                </p>
                <a
                  href="mailto:office@laddco.com"
                  className="text-[#f5f2ed] text-lg hover:text-[#c0513a] transition-colors duration-300"
                  style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
                >
                  office@laddco.com
                </a>
              </div>

              <div className="pt-8 border-t border-[#f5f2ed]/10">
                <p
                  className="text-[#f5f2ed]/30 text-[10px] tracking-[0.2em] uppercase mb-6"
                  style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
                >
                  Enquiry
                </p>
                <div className="space-y-4">
                  {[
                    { label: "Name", type: "text", placeholder: "Your full name" },
                    { label: "Organisation", type: "text", placeholder: "Company or family office" },
                    { label: "Email", type: "email", placeholder: "your@email.com" },
                  ].map((field) => (
                    <div key={field.label}>
                      <label
                        className="block text-[#f5f2ed]/30 text-[10px] tracking-[0.15em] uppercase mb-2"
                        style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
                        htmlFor={`field-${field.label.toLowerCase()}`}
                      >
                        {field.label}
                      </label>
                      <input
                        id={`field-${field.label.toLowerCase()}`}
                        type={field.type}
                        placeholder={field.placeholder}
                        className="w-full bg-transparent border-b border-[#f5f2ed]/20 py-2.5 text-[#f5f2ed] text-sm placeholder:text-[#f5f2ed]/20 focus:outline-none focus:border-[#f5f2ed]/50 transition-colors duration-200"
                        style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
                      />
                    </div>
                  ))}

                  <div>
                    <label
                      className="block text-[#f5f2ed]/30 text-[10px] tracking-[0.15em] uppercase mb-2"
                      style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
                      htmlFor="field-message"
                    >
                      Brief note
                    </label>
                    <textarea
                      id="field-message"
                      rows={3}
                      placeholder="How we can help..."
                      className="w-full bg-transparent border-b border-[#f5f2ed]/20 py-2.5 text-[#f5f2ed] text-sm placeholder:text-[#f5f2ed]/20 focus:outline-none focus:border-[#f5f2ed]/50 transition-colors duration-200 resize-none"
                      style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)", fontWeight: 300 }}
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      className="text-[#f5f2ed] border border-[#f5f2ed]/30 hover:bg-[#f5f2ed] hover:text-[#2a2a27] px-8 py-3 text-[10px] tracking-[0.2em] uppercase transition-all duration-300 group"
                      style={{ fontFamily: "var(--font-body-loaded, 'Jost', sans-serif)" }}
                    >
                      Submit enquiry
                      <span className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
