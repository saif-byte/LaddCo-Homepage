import { ArrowRight } from "lucide-react";

export function ContactSection() {
  return (
    <section
      id="intro"
      className="bg-[var(--color-charcoal)] py-24 md:py-36 relative overflow-hidden"
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 lg:px-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — statement */}
          <div>
            <p className="label text-white/30 mb-6">Request an Introduction</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-white
                           leading-[1.15] mb-8 italic font-light">
              Relationships begin with a conversation. Ours are built to last.
            </h2>
            <p className="text-sm text-white/50 leading-relaxed max-w-md">
              We accept a limited number of new client relationships each year. Introductions
              are by referral or direct enquiry and are subject to review by the principal team.
            </p>

            <a
              href="mailto:office@laddco.com"
              className="inline-flex items-center gap-2 mt-8 text-[var(--color-accent)]
                         text-sm hover:opacity-70 transition-opacity group"
            >
              office@laddco.com
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Right — contact form / detail */}
          <div className="border border-white/10 p-8 md:p-10">
            <p className="label text-white/40 mb-8">Enquiry</p>

            <div className="space-y-6">
              {[
                { label: "Full Name", type: "text", placeholder: "Your name" },
                { label: "Email Address", type: "email", placeholder: "Your email" },
                { label: "Organisation", type: "text", placeholder: "Optional" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="label text-white/40 block mb-2">{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full bg-transparent border-b border-white/20 py-2.5 text-sm
                               text-white placeholder-white/25 outline-none
                               focus:border-white/50 transition-colors"
                  />
                </div>
              ))}

              <div>
                <label className="label text-white/40 block mb-2">Nature of Enquiry</label>
                <textarea
                  rows={3}
                  placeholder="Brief description of your interests"
                  className="w-full bg-transparent border-b border-white/20 py-2.5 text-sm
                             text-white placeholder-white/25 outline-none resize-none
                             focus:border-white/50 transition-colors"
                />
              </div>

              <button
                type="button"
                className="w-full mt-2 py-3.5 bg-[var(--color-accent)] text-white text-[0.6875rem]
                           tracking-widest uppercase hover:bg-[var(--color-accent)]/90
                           transition-colors duration-300 flex items-center justify-center gap-2 group"
              >
                Submit Introduction Request
                <ArrowRight
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
