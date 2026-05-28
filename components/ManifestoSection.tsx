"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const MANIFESTO_WORDS = [
  "Luxury", "is", "not", "decoration.", "It", "is", "precision", "made", "emotional.",
  "We", "design", "impossible", "private", "worlds", "for", "those", "who", "have",
  "seen", "everything", "and", "still", "expect", "to", "be", "moved.",
];

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef   = useRef<(HTMLSpanElement | null)[]>([]);
  const labelRef   = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const words = wordsRef.current.filter(Boolean) as HTMLSpanElement[];
      if (words.length) {
        // Set initial states
        gsap.set(labelRef.current, { opacity: 0, y: 20 });
        gsap.set(words, { opacity: 0.08 });
        if (dividerRef.current) {
          gsap.set(dividerRef.current, { scaleX: 0, opacity: 0 });
        }

        // Pinned main timeline for premium, smooth text reveal
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=120%",
            pin: true,
            scrub: 1.2,
          },
        });

        // 1. Reveal label
        tl.to(labelRef.current, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" });

        // 2. Reveal words staggeredly
        words.forEach((word, i) => {
          const startPos = 0.2 + (i / words.length) * 0.65;
          tl.to(word, { opacity: 1, ease: "power1.out", duration: 0.08 }, startPos);
        });

        // 3. Reveal divider line at the end
        if (dividerRef.current) {
          tl.to(dividerRef.current, { scaleX: 1, opacity: 1, duration: 0.15, ease: "power2.out" }, 0.88);
        }
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="relative w-full py-32 flex flex-col items-center justify-center px-8 md:px-16 overflow-hidden"
      style={{ background: "var(--background)", minHeight: "100vh" }}
      aria-label="Manifesto"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(200,169,106,0.07) 0%, transparent 70%)",
        }}
      />

      <div ref={contentRef} className="relative z-10 max-w-5xl mx-auto w-full">
        <div
          ref={labelRef}
          className="text-section-label mb-12 text-center"
          style={{ opacity: 0 }}
        >
          02 — The Manifesto
        </div>

        <p
          className="text-manifesto text-center leading-[1.2]"
          aria-label={MANIFESTO_WORDS.join(" ")}
        >
          {MANIFESTO_WORDS.map((word, i) => (
            <span
              key={i}
              ref={(el) => { wordsRef.current[i] = el; }}
              className="inline-block mr-[0.28em] mb-[0.12em]"
              style={{
                color: word.endsWith(".") ? "var(--champagne)" : "var(--ink)",
                willChange: "opacity",
              }}
            >
              {word}
            </span>
          ))}
        </p>

        <div className="mt-16 flex justify-center">
          <div
            ref={dividerRef}
            className="w-24 h-[1px] origin-center"
            style={{ background: "linear-gradient(90deg, transparent, var(--champagne), transparent)" }}
          />
        </div>
      </div>

      <div className="absolute bottom-8 right-8 text-section-label opacity-30">
        AUREON / MMXXIV
      </div>
    </section>
  );
}
