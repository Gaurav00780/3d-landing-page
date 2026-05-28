"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const CRAFT_STEPS = [
  {
    number: "01",
    title: "Conception",
    description: "Every commission begins with a conversation that spans weeks. We listen for the invisible — what cannot be said, but must be felt.",
  },
  {
    number: "02",
    title: "Material Intelligence",
    description: "Travertine quarried in Tivoli. Bronze cast in Verona. Oak from centuries-old French forests. Each material chosen for emotional resonance.",
  },
  {
    number: "03",
    title: "Structural Poetry",
    description: "Our engineers and poets work as one. Structure emerges not from calculation alone, but from the rhythm of lived experience.",
  },
  {
    number: "04",
    title: "The Final Breath",
    description: "When light enters the space for the first time, something irreversible occurs. A world becomes real.",
  },
];

export default function CraftSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const modelContainerRef = useRef<HTMLDivElement>(null);
  const stepsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRef = useRef<HTMLDivElement>(null);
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
            opacity: 1, y: 0, duration: 0.7, ease: "power2.out",
            scrollTrigger: {
              trigger: section, start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Title entrance
      if (titleRef.current) {
        gsap.fromTo(titleRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: {
              trigger: section, start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Steps stagger in as they enter viewport
      stepsRefs.current.forEach((step, i) => {
        if (!step) return;
        gsap.fromTo(step,
          { opacity: 0, x: -24 },
          {
            opacity: 1, x: 0, duration: 0.5, ease: "power2.out",
            delay: i * 0.08,
            scrollTrigger: {
              trigger: step, start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Model container fade-in
      if (modelContainerRef.current) {
        gsap.fromTo(modelContainerRef.current,
          { opacity: 0, scale: 0.96 },
          {
            opacity: 1, scale: 1, duration: 1, ease: "power2.out",
            scrollTrigger: {
              trigger: section, start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="relative w-full py-24 overflow-hidden"
      style={{ background: "var(--surface)", minHeight: "100vh" }}
      aria-label="Craft Process"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(rgba(138,106,62,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(138,106,62,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 px-8 md:px-16 lg:px-24 items-center" style={{ minHeight: "calc(100vh - 12rem)" }}>
        {/* Left: Typography */}
        <div className="flex flex-col justify-center">
          <div ref={labelRef} className="text-section-label mb-6">
            04 — The Craft
          </div>

          <div ref={titleRef} className="opacity-0">
            <h2 className="text-[clamp(3rem,6vw,6rem)] font-display font-bold text-[var(--ink)] tracking-[-0.05em] leading-[0.85] mb-10">
              Made with<br />
              <span className="font-editorial italic" style={{ color: "var(--champagne)" }}>intention.</span>
            </h2>
          </div>

          <div className="space-y-8">
            {CRAFT_STEPS.map((step, i) => (
              <div
                key={step.number}
                ref={(el) => { stepsRefs.current[i] = el; }}
                className="flex gap-6 opacity-0"
              >
                <div
                  className="text-xs font-mono font-medium mt-1 flex-shrink-0"
                  style={{ color: "var(--champagne)" }}
                >
                  {step.number}
                </div>
                <div>
                  <div className="font-display font-semibold text-[var(--ink)] text-lg tracking-[-0.02em] mb-2">
                    {step.title}
                  </div>
                  <p className="text-[var(--muted-ink)] text-sm leading-relaxed font-editorial italic">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Premium 2D Architectural Render */}
        <div className="hidden lg:flex items-center justify-center">
          <div
            ref={modelContainerRef}
            className="relative w-full max-w-md h-[480px] rounded-2xl overflow-hidden border border-[rgba(138,106,62,0.15)] group shadow-[0_24px_80px_rgba(23,19,15,0.08)] bg-white opacity-0"
          >
            {/* The render image */}
            <div
              className="absolute inset-0 scale-105 transition-transform duration-700 group-hover:scale-100"
              style={{
                backgroundImage: "url('/images/villa-01.webp')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            {/* Elegant vignette and content */}
            <div
              className="absolute inset-0 z-10 flex flex-col justify-end p-8 text-left"
              style={{
                background: "linear-gradient(to top, rgba(23,19,15,0.92) 0%, rgba(23,19,15,0.3) 50%, transparent 100%)"
              }}
            >
              <div className="text-section-label mb-2 text-[var(--champagne)]">
                Architectural Study
              </div>
              <h4 className="font-display font-bold text-white text-xl tracking-[-0.03em] mb-2 leading-tight">
                Cliffside Sky Villa
              </h4>
              <p className="text-white/60 text-xs leading-relaxed font-editorial italic max-w-xs">
                A trajectory in travertine and glass, carved into the limestone cliffs of Côte d'Azur — where structure and horizon merge into a singular experience.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Corner decoration */}
      <div className="absolute bottom-8 right-8 text-section-label opacity-40">
        Meshy AI Villa / Three.js
      </div>
    </section>
  );
}
