"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const AMENITIES = [
  {
    id: "spa",
    title: "The Sanctuary Spa",
    subtitle: "Basalt & steam. Silence & water.",
    description: "A subterranean world of volcanic stone, thermal water, and absolute stillness. Designed to slow time itself.",
    details: ["Hammam & steam rooms", "Cryotherapy suite", "Flotation therapy", "Sound healing chamber"],
    image: "/images/spa.png",
  },
  {
    id: "vault",
    title: "The Art Vault",
    subtitle: "Climate-controlled. Museum-grade.",
    description: "A private gallery buried beneath the estate, where your collection rests in atmospheric perfection.",
    details: ["Museum-grade humidity control", "Advanced security systems", "Curatorial consultation", "Custom display lighting"],
    image: "/images/vault.png",
  },
  {
    id: "pool",
    title: "The Horizon Pool",
    subtitle: "Zero-edge. Infinite sky.",
    description: "An infinity edge that dissolves into the landscape, creating a seamless membrane between estate and earth.",
    details: ["Zero-edge design", "Automated cover system", "Thermal regulation", "Underwater acoustics"],
    image: "/images/pool.png",
  },
];

export default function SignatureAmenitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeAmenity, setActiveAmenity] = useState(0);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Label entrance
      if (labelRef.current) {
        gsap.fromTo(labelRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0,
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse",
            }
          }
        );
      }

      // Image curtain reveals
      imageRefs.current.forEach((img, i) => {
        if (!img) return;
        gsap.fromTo(img,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top 70%",
              toggleActions: "play none none reverse",
            }
          }
        );
      });

      // Content reveals
      contentRefs.current.forEach((content) => {
        if (!content) return;
        gsap.fromTo(content,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: content.parentElement,
              start: "top 70%",
              toggleActions: "play none none reverse",
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="amenities"
      className="relative w-full overflow-hidden py-24"
      style={{ background: "var(--surface)" }}
      aria-label="Signature Amenities"
    >
      {/* Section header */}
      <div className="px-8 md:px-16 lg:px-24 mb-20">
        <div ref={labelRef} className="text-section-label mb-4 opacity-0">
          05 — Signature Amenities
        </div>
        <div className="flex items-end justify-between">
          <h2 className="text-[clamp(3rem,6vw,6rem)] font-display font-bold text-[var(--ink)] tracking-[-0.05em] leading-[0.85]">
            Spaces that<br />
            <span className="font-editorial italic" style={{ color: "var(--champagne)" }}>transcend.</span>
          </h2>
          <p className="hidden md:block font-editorial italic text-[var(--muted-ink)] max-w-xs text-right leading-relaxed">
            Each amenity is conceived as a destination within the destination — a world within your world.
          </p>
        </div>
      </div>

      {/* Amenities */}
      <div className="space-y-4 px-8 md:px-16 lg:px-24">
        {AMENITIES.map((amenity, i) => (
          <div
            key={amenity.id}
            className="group relative rounded-2xl overflow-hidden cursor-pointer"
            style={{ minHeight: "320px" }}
            onClick={() => setActiveAmenity(activeAmenity === i ? -1 : i)}
          >
            {/* Background image */}
            <div
              ref={(el) => { imageRefs.current[i] = el; }}
              className="absolute inset-0"
              style={{
                backgroundImage: `url('${amenity.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Dark overlay for legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 60%, rgba(0,0,0,0.1) 100%)",
                }}
              />
            </div>

            {/* Content */}
            <div
              ref={(el) => { contentRefs.current[i] = el; }}
              className="relative z-10 flex items-center h-full min-h-[320px] px-12 py-10"
            >
              <div className="flex-1">
                <div className="text-section-label mb-4" style={{ color: "rgba(200,169,106,0.7)" }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-[clamp(2rem,4vw,3.5rem)] font-display font-bold text-white tracking-[-0.04em] leading-[0.9] mb-3">
                  {amenity.title}
                </h3>
                <p className="font-editorial italic text-white/60 text-lg mb-6">{amenity.subtitle}</p>
                <p className="text-white/50 max-w-md leading-relaxed text-sm">{amenity.description}</p>
              </div>

              {/* Details list (visible on hover/active) */}
              <div className={`flex-shrink-0 w-72 transition-all duration-500 ${activeAmenity === i ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                  <div className="text-section-label mb-4" style={{ color: "rgba(200,169,106,0.8)" }}>
                    Features
                  </div>
                  <ul className="space-y-3">
                    {amenity.details.map((detail, j) => (
                      <li key={j} className="flex items-center gap-3 text-white/70 text-sm">
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--champagne)" }} />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 ml-8">
                <div
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${activeAmenity === i ? "bg-[var(--champagne)] border-[var(--champagne)]" : "border-white/30 group-hover:border-white/60"}`}
                >
                  <span className={`text-sm transition-transform duration-300 ${activeAmenity === i ? "text-white rotate-45" : "text-white/50"}`}>
                    +
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
