"use client";

interface SectionDividerProps {
  variant?: "light" | "dark";
}

/**
 * A clear visual break between sections.
 * "light" → used before/after light-background sections (Manifesto, Craft, Amenities, CTA)
 * "dark"  → used before/after dark-background sections (Anthology, Services, Private Access)
 */
export default function SectionDivider({ variant = "light" }: SectionDividerProps) {
  const isLight = variant === "light";

  return (
    <div
      className="relative w-full flex items-center justify-center overflow-hidden"
      style={{
        height: "80px",
        background: isLight ? "var(--background)" : "var(--ink)",
        zIndex: 5,
      }}
      aria-hidden="true"
    >
      {/* Central horizontal rule */}
      <div className="flex items-center gap-4 w-full max-w-5xl px-8 md:px-16">
        <div
          className="flex-1 h-[1px]"
          style={{
            background: isLight
              ? "linear-gradient(90deg, transparent, rgba(138,106,62,0.25), transparent)"
              : "linear-gradient(90deg, transparent, rgba(200,169,106,0.2), transparent)",
          }}
        />
        {/* Aureon diamond mark */}
        <div
          className="w-1.5 h-1.5 rotate-45 flex-shrink-0"
          style={{
            background: isLight ? "var(--stone)" : "rgba(200,169,106,0.4)",
          }}
        />
        <div
          className="flex-1 h-[1px]"
          style={{
            background: isLight
              ? "linear-gradient(90deg, transparent, rgba(138,106,62,0.25), transparent)"
              : "linear-gradient(90deg, transparent, rgba(200,169,106,0.2), transparent)",
          }}
        />
      </div>
    </div>
  );
}
