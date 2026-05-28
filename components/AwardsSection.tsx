"use client";

const AWARDS = [
  { year: "2024", title: "Pritzker Architecture Prize", category: "Global Excellence" },
  { year: "2024", title: "RIBA International Award", category: "Residential Design" },
  { year: "2023", title: "AD100", category: "Architectural Digest" },
  { year: "2023", title: "Wallpaper* Design Award", category: "Best Private Residence" },
  { year: "2022", title: "World Architecture Festival", category: "Future Projects" },
  { year: "2022", title: "Frame Awards", category: "Interior Architecture" },
];

export default function AwardsSection() {
  return (
    <section
      id="awards"
      className="relative w-full py-32 overflow-hidden"
      style={{ background: "var(--ink)" }}
      aria-label="Awards & Recognition"
    >
      <div className="px-8 md:px-16 lg:px-24">
        <div className="text-section-label mb-6" style={{ color: "rgba(200,169,106,0.7)" }}>
          Recognition
        </div>
        <h2 className="text-[clamp(3rem,6vw,6rem)] font-display font-bold text-white tracking-[-0.05em] leading-[0.85] mb-16">
          The world<br />
          <span className="font-editorial italic" style={{ color: "var(--champagne)" }}>has noticed.</span>
        </h2>

        <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          {AWARDS.map((award, i) => (
            <div
              key={i}
              className="group flex items-center justify-between py-6 transition-all duration-300 hover:pl-4"
            >
              <div className="flex items-center gap-8">
                <span className="font-mono text-xs" style={{ color: "rgba(200,169,106,0.4)" }}>
                  {award.year}
                </span>
                <div>
                  <div className="font-display font-semibold text-white text-lg tracking-[-0.02em] group-hover:text-[var(--champagne)] transition-colors duration-300">
                    {award.title}
                  </div>
                  <div className="text-section-label mt-1" style={{ color: "rgba(255,255,255,0.3)" }}>
                    {award.category}
                  </div>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-white/50 text-xs">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
