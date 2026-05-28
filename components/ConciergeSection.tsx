"use client";

export default function ConciergeSection() {
  return (
    <section
      id="concierge"
      className="relative w-full py-32 overflow-hidden"
      style={{ background: "var(--background)" }}
      aria-label="Concierge"
    >
      <div className="px-8 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="text-section-label mb-6">White Glove Concierge</div>
          <h2 className="text-[clamp(3rem,6vw,6rem)] font-display font-bold text-[var(--ink)] tracking-[-0.05em] leading-[0.85] mb-8">
            Always<br />
            <span className="font-editorial italic" style={{ color: "var(--champagne)" }}>prepared.</span>
          </h2>
          <p className="font-editorial italic text-[var(--muted-ink)] text-lg leading-relaxed max-w-md mb-8">
            Your estate is always in a state of perfect readiness — 72 hours notice is all we require to prepare any of your properties anywhere in the world.
          </p>
          <button
            className="flex items-center gap-3 text-[var(--ink)] text-xs tracking-[0.2em] uppercase font-medium border-b pb-1 transition-all duration-300 hover:border-[var(--champagne)] hover:text-[var(--champagne)]"
            style={{ borderColor: "var(--stone)" }}
          >
            Explore Concierge
            <span>→</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { title: "Estate Preparation", time: "72h notice" },
            { title: "Chef Placement", time: "Global roster" },
            { title: "Security Detail", time: "24/7 coordination" },
            { title: "Private Aviation", time: "Fleet access" },
          ].map((service) => (
            <div
              key={service.title}
              className="p-6 rounded-2xl border border-[var(--stone)]/30 hover:border-[var(--champagne)]/30 transition-all duration-300"
              style={{ background: "var(--surface)" }}
            >
              <div className="text-section-label mb-2" style={{ color: "var(--champagne)" }}>
                {service.time}
              </div>
              <div className="font-display font-semibold text-[var(--ink)] text-sm tracking-[-0.01em]">
                {service.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
