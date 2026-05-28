"use client";

export default function BespokeCraftSection() {
  const CRAFT_ITEMS = [
    {
      number: "01",
      title: "Stone Detailing",
      description: "Hand-carved limestone capitals and corbels, each requiring weeks of artisanal precision.",
    },
    {
      number: "02",
      title: "Glass Engineering",
      description: "Structural glass facades spanning 18 meters, engineered to flex in wind without a single seam.",
    },
    {
      number: "03",
      title: "Water Architecture",
      description: "Infinity channels, mirror pools, and cascading walls designed with hydraulic precision.",
    },
    {
      number: "04",
      title: "Blueprint Artistry",
      description: "Every plan is a work of art — hand-drafted alongside digital precision models.",
    },
  ];

  return (
    <section
      id="bespoke-craft"
      className="relative w-full py-32 overflow-hidden"
      style={{ background: "var(--surface)" }}
      aria-label="Bespoke Craft"
    >
      <div className="px-8 md:px-16 lg:px-24">
        <div className="text-section-label mb-6">Bespoke Craft</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-[clamp(3rem,6vw,6rem)] font-display font-bold text-[var(--ink)] tracking-[-0.05em] leading-[0.85]">
              Crafted<br />
              <span className="font-editorial italic" style={{ color: "var(--champagne)" }}>by hand.</span>
            </h2>
            <p className="font-editorial italic text-[var(--muted-ink)] mt-6 text-lg leading-relaxed max-w-md">
              We collaborate with master craftsmen across 40 countries — not because it is necessary, but because excellence demands it.
            </p>
          </div>

          <div className="space-y-8">
            {CRAFT_ITEMS.map((item) => (
              <div key={item.number} className="flex gap-6 group">
                <div className="font-mono text-xs font-medium mt-1 flex-shrink-0" style={{ color: "var(--champagne)" }}>
                  {item.number}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[var(--ink)] text-lg tracking-[-0.02em] mb-2 group-hover:text-[var(--champagne)] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-[var(--muted-ink)] text-sm leading-relaxed font-editorial italic">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
