"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

export default function PrivateAccessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const section = sectionRef.current;
    const spotlight = spotlightRef.current;
    if (!section || !spotlight) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const tick = () => {
      posRef.current.x += (mouseRef.current.x - posRef.current.x) * 0.08;
      posRef.current.y += (mouseRef.current.y - posRef.current.y) * 0.08;

      spotlight.style.background = `radial-gradient(
        circle 300px at ${posRef.current.x}px ${posRef.current.y}px,
        rgba(200,169,106,0.12) 0%,
        rgba(138,106,62,0.06) 30%,
        transparent 70%
      )`;

      rafRef.current = requestAnimationFrame(tick);
    };

    section.addEventListener("mousemove", onMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    // Title entrance
    if (titleRef.current) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none reverse",
        }
      });

      tl.from(titleRef.current.querySelectorAll(".reveal-word"), {
        opacity: 0,
        y: 30,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
      });
    }

    return () => {
      section.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="private-access"
      className="relative w-full py-40 overflow-hidden cursor-none"
      style={{ background: "#0d0a07" }}
      aria-label="Private Access"
    >
      {/* Spotlight effect */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 pointer-events-none z-[1] transition-none"
      />

      {/* Textured background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(200,169,106,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,169,106,1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      <div ref={titleRef} className="relative z-10 px-8 md:px-16 lg:px-24 max-w-5xl mx-auto text-center">
        <div className="text-section-label mb-8 reveal-word" style={{ color: "rgba(200,169,106,0.5)" }}>
          07 — Private Access
        </div>

        <h2 className="text-[clamp(3rem,8vw,8rem)] font-display font-bold tracking-[-0.06em] leading-[0.85] mb-10">
          {["Some", "things", "are", "not", "for", "sale."].map((word, i) => (
            <span
              key={i}
              className="reveal-word inline-block mr-[0.2em]"
              style={{
                color: i < 4 ? "rgba(255,255,255,0.15)" : "var(--champagne)",
              }}
            >
              {word}
            </span>
          ))}
        </h2>

        <p className="font-editorial italic text-white/30 text-[clamp(1rem,2vw,1.4rem)] max-w-2xl mx-auto leading-relaxed reveal-word mb-16">
          Private membership grants access to estates before they exist — commissioned for you, by name, before construction begins. There is no application. Only an introduction.
        </p>

        <div className="reveal-word flex items-center justify-center gap-6">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-[1px]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(200,169,106,0.5))" }}
            />
            <span className="text-section-label" style={{ color: "rgba(200,169,106,0.5)" }}>
              By introduction only
            </span>
            <div
              className="w-12 h-[1px]"
              style={{ background: "linear-gradient(90deg, rgba(200,169,106,0.5), transparent)" }}
            />
          </div>
        </div>
      </div>

      {/* Floating ambient lights */}
      <div
        className="absolute top-1/4 left-1/4 w-48 h-48 rounded-full pointer-events-none opacity-5 animate-float"
        style={{ background: "radial-gradient(circle, rgba(200,169,106,0.8) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full pointer-events-none opacity-5 animate-float"
        style={{
          background: "radial-gradient(circle, rgba(138,106,62,0.8) 0%, transparent 70%)",
          animationDelay: "3s",
        }}
      />
    </section>
  );
}
