"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const SERVICES = [
  {
    id: "acquire",
    label: "Acquire",
    number: "01",
    title: "Private Acquisition",
    tagline: "Find the impossible.",
    description:
      "We locate estates that are never publicly listed — properties held within the private networks of families who move silently. Our acquisition service operates through relationships built over decades.",
    features: [
      "Access to off-market estates worldwide",
      "Discreet approach and negotiation",
      "Full due diligence and legal coordination",
      "White-glove relocation support",
    ],
    image: "/images/buy.png",
    gradient:
      "linear-gradient(135deg, rgba(28,21,8,0.88) 0%, rgba(46,32,16,0.72) 60%, rgba(61,42,20,0.62) 100%)",
  },
  {
    id: "design",
    label: "Design",
    number: "02",
    title: "Bespoke Design",
    tagline: "Architecture as autobiography.",
    description:
      "Every line drawn carries the weight of intention. We design from the inside out — understanding how you live before we draw a single line. The result is not a house. It is a world.",
    features: [
      "Concept to completion oversight",
      "International master craftsmen",
      "Material sourcing across 40 countries",
      "Post-completion refinement service",
    ],
    image: "/images/staircase.png",
    gradient:
      "linear-gradient(135deg, rgba(20,18,8,0.88) 0%, rgba(30,28,16,0.72) 60%, rgba(42,37,24,0.62) 100%)",
  },
  {
    id: "curate",
    label: "Curate",
    number: "03",
    title: "Portfolio Curation",
    tagline: "Manage. Evolve. Transcend.",
    description:
      "For those who hold multiple private residences across the world, we offer a complete portfolio management service that ensures each property remains exceptional — always prepared for your arrival.",
    features: [
      "Global property portfolio management",
      "Seasonal readiness programs",
      "Staff recruitment and oversight",
      "Monetisation through exclusive rental",
    ],
    image: "/images/living.png",
    gradient:
      "linear-gradient(135deg, rgba(10,18,16,0.88) 0%, rgba(16,30,24,0.72) 60%, rgba(24,40,32,0.62) 100%)",
  },
];

export default function ServicesSection() {
  const [activeService, setActiveService] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Refresh all ScrollTrigger positions after service card height animation completes
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 450); // matches the 400ms duration of the framer-motion card expansion
    return () => clearTimeout(timer);
  }, [activeService]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Label entrance
      if (labelRef.current) {
        gsap.fromTo(
          labelRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Heading entrance
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Cards staggered entrance — target the actual DOM children of the grid
      if (cardsWrapRef.current) {
        const cards = Array.from(cardsWrapRef.current.children) as HTMLElement[];
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 60%",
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
      id="services"
      className="relative w-full py-24 overflow-hidden"
      style={{ background: "var(--ink)" }}
      aria-label="Services"
    >
      {/* Background grid decoration */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(200,169,106,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,169,106,1) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
        }}
      />

      <div className="relative z-10 px-8 md:px-16 lg:px-24">
        {/* Header */}
        <div className="mb-20">
          <div
            ref={labelRef}
            className="text-section-label mb-4"
            style={{ color: "rgba(200,169,106,0.7)", opacity: 0 }}
          >
            06 — Services
          </div>
          <div ref={headingRef} style={{ opacity: 0 }}>
            <h2 className="text-[clamp(3rem,6vw,6rem)] font-display font-bold text-white tracking-[-0.05em] leading-[0.85]">
              Three paths.<br />
              <span className="font-editorial italic" style={{ color: "var(--champagne)" }}>
                One world.
              </span>
            </h2>
          </div>
        </div>

        {/* Service cards */}
        <div
          ref={cardsWrapRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4"
        >
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="relative rounded-2xl overflow-hidden cursor-pointer group"
              style={{ minHeight: "500px" }}
              onClick={() =>
                setActiveService(
                  activeService === service.id ? null : service.id
                )
              }
            >
              {/* Background image */}
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${service.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{ background: service.gradient }}
              />

              <div className="relative z-10 p-8 h-full flex flex-col justify-between" style={{ minHeight: "500px" }}>
                {/* Top */}
                <div>
                  <div className="flex items-start justify-between mb-8">
                    <div
                      className="font-mono text-xs font-medium"
                      style={{ color: "rgba(200,169,106,0.6)" }}
                    >
                      {service.number}
                    </div>
                    <motion.div
                      className="w-8 h-8 rounded-full border flex items-center justify-center"
                      style={{ borderColor: "rgba(200,169,106,0.3)" }}
                      animate={{ rotate: activeService === service.id ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-[var(--champagne)] text-sm">+</span>
                    </motion.div>
                  </div>

                  <div
                    className="text-section-label mb-2"
                    style={{ color: "rgba(200,169,106,0.7)" }}
                  >
                    {service.label}
                  </div>

                  <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-display font-bold text-white tracking-[-0.04em] leading-[0.9] mb-3">
                    {service.title}
                  </h3>

                  <p className="font-editorial italic text-white/50 text-base">
                    {service.tagline}
                  </p>
                </div>

                {/* Expanded content */}
                <AnimatePresence>
                  {activeService === service.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8 border-t border-white/10 mt-8">
                        <p className="text-white/60 text-sm leading-relaxed mb-6">
                          {service.description}
                        </p>
                        <ul className="space-y-3">
                          {service.features.map((feature, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-3 text-white/50 text-sm"
                            >
                              <span
                                className="flex-shrink-0 mt-1"
                                style={{ color: "var(--champagne)" }}
                              >
                                —
                              </span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <button className="mt-8 w-full py-3 border border-[var(--champagne)]/30 rounded-full text-[var(--champagne)] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[var(--champagne)]/10 transition-all duration-300">
                          Begin Enquiry
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom bar */}
                {activeService !== service.id && (
                  <div className="mt-8">
                    <div
                      className="w-12 h-[1px] group-hover:w-24 transition-all duration-500"
                      style={{ background: "rgba(200,169,106,0.4)" }}
                    />
                  </div>
                )}
              </div>

              {/* Large number watermark */}
              <div
                className="absolute -bottom-4 -right-4 font-display font-bold select-none pointer-events-none opacity-[0.04]"
                style={{ fontSize: "8rem", lineHeight: 1, color: "var(--champagne)" }}
              >
                {service.number}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
