"use client";

export default function MaterialitySection() {
  const MATERIALS = [
    {
      id: "travertine",
      name: "Travertine",
      origin: "Tivoli, Italy",
      description: "Quarried from the same hills that supplied the Colosseum. Each slab carries the memory of millions of years.",
      color: "#D8C3A5",
    },
    {
      id: "bronze",
      name: "Patinated Bronze",
      origin: "Verona, Italy",
      description: "Hand-cast and chemically aged to achieve the precise oxidation of a century compressed into months.",
      color: "#8A6A3E",
    },
    {
      id: "oak",
      name: "Ancient Oak",
      origin: "Périgord, France",
      description: "Reclaimed from 18th-century barns. Grain patterns that took three hundred years to form.",
      color: "#6B4E2A",
    },
  ];

  return (
    <section
      id="materiality"
      className="relative w-full py-32 overflow-hidden"
      style={{ background: "var(--ink)" }}
      aria-label="Materiality"
    >
      <div className="px-8 md:px-16 lg:px-24">
        <div className="text-section-label mb-6" style={{ color: "rgba(200,169,106,0.7)" }}>
          Material Intelligence
        </div>
        <h2 className="text-[clamp(3rem,6vw,6rem)] font-display font-bold text-white tracking-[-0.05em] leading-[0.85] mb-16">
          The substance<br />
          <span className="font-editorial italic" style={{ color: "var(--champagne)" }}>of permanence.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MATERIALS.map((material) => (
            <div
              key={material.id}
              className="group relative p-8 rounded-2xl overflow-hidden border border-white/5 hover:border-[var(--champagne)]/20 transition-all duration-500"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              {/* Material swatch */}
              <div
                className="w-16 h-16 rounded-xl mb-6 transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${material.color}dd, ${material.color}55)`,
                  boxShadow: `0 8px 32px ${material.color}33`,
                }}
              />

              <div className="text-section-label mb-2" style={{ color: "rgba(200,169,106,0.6)" }}>
                {material.origin}
              </div>
              <h3 className="text-xl font-display font-bold text-white tracking-[-0.02em] mb-3">
                {material.name}
              </h3>
              <p className="font-editorial italic text-white/40 text-sm leading-relaxed">
                {material.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
