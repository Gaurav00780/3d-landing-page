"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const PROJECTS = [
  {
    id: "villa-01",
    title: "Villa Seraphine",
    location: "Côte d'Azur, France",
    year: "2024",
    area: "1,840 m²",
    type: "Private Villa",
    description: "A cascading stone residence carved into the limestone cliffs above Eze, merging with the Mediterranean horizon.",
    image: "/images/villa-01.webp",
  },
  {
    id: "tower-01",
    title: "Tower Nocturne",
    location: "Manhattan, New York",
    year: "2023",
    area: "3,200 m²",
    type: "Residential Tower",
    description: "Forty-two floors of bronzed glass and hand-poured concrete, redefining the Manhattan skyline after dark.",
    image: "/images/tower-01.webp",
  },
  {
    id: "estate-01",
    title: "Estate Umbra",
    location: "Lake Como, Italy",
    year: "2023",
    area: "2,560 m²",
    type: "Private Estate",
    description: "A lakeside compound conceived in travertine and ancient oak, where privacy is the ultimate luxury.",
    image: "/images/estate-01.webp",
  },
];

export default function AnthologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const totalWidth = track.scrollWidth - window.innerWidth;

      // Horizontal scroll
      const horizontalScroll = gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${totalWidth + window.innerHeight}`,
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            const idx = Math.min(Math.floor(progress * PROJECTS.length), PROJECTS.length - 1);
            setActiveProject(idx);
          },
        },
      });

      // Parallax on each card image
      imageRefs.current.forEach((img) => {
        if (!img) return;
        gsap.fromTo(img,
          { x: "-8%" },
          {
            x: "8%",
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "left right",
              end: "right left",
              scrub: true,
              containerAnimation: horizontalScroll,
            },
          }
        );
      });

      // Card entrance animations
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "left 80%",
              containerAnimation: horizontalScroll,
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="anthology"
      className="relative w-full overflow-hidden"
      style={{ background: "var(--ink)" }}
      aria-label="Project Anthology"
    >
      {/* Section header */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 md:px-16 pt-12">
        <div>
          <p className="text-section-label" style={{ color: "rgba(200,169,106,0.7)" }}>03 — Worlds</p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-display font-bold text-white tracking-[-0.05em] mt-1">
            The Anthology
          </h2>
        </div>

        {/* Project counter */}
        <div className="flex items-center gap-3">
          {PROJECTS.map((_, i) => (
            <div
              key={i}
              className="h-[1px] transition-all duration-500"
              style={{
                width: activeProject === i ? "32px" : "12px",
                background: activeProject === i ? "var(--champagne)" : "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="flex h-screen items-end pb-8 pt-24 md:pb-12 md:pt-28"
        style={{ width: `${PROJECTS.length * 100}vw` }}
      >
        {PROJECTS.map((project, i) => (
          <div
            key={project.id}
            ref={(el) => { cardRefs.current[i] = el; }}
            className="relative flex-shrink-0 w-screen h-full px-8 md:px-16 flex items-end"
          >
            {/* Background image container / rounded card */}
            <div className="absolute inset-8 md:inset-16 rounded-2xl overflow-hidden">
              <div
                ref={(el) => { imageRefs.current[i] = el; }}
                className="absolute inset-0 scale-110"
                style={{
                  backgroundImage: `url('${project.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
                  }}
                />
              </div>

              {/* Card content - perfectly bounded & padded within the rounded card */}
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 md:p-12 lg:p-16 text-left">
                <div className="text-section-label mb-2 md:mb-4 text-[var(--champagne)]">
                  {project.type} / {project.year}
                </div>
                <h3 className="text-[clamp(1.8rem,4vw,3.5rem)] font-display font-bold text-white tracking-[-0.05em] leading-[0.95] mb-2 md:mb-4">
                  {project.title}
                </h3>
                <p className="text-white/50 text-xs md:text-sm tracking-widest mb-3 md:mb-4">{project.location}</p>
                <p className="font-editorial italic text-white/70 text-sm md:text-lg leading-relaxed mb-4 md:mb-6 max-w-md">
                  {project.description}
                </p>

                <div className="flex items-center gap-6 md:gap-8">
                  <div>
                    <div className="text-section-label text-white/30 text-[9px] md:text-[10px]">Area</div>
                    <div className="text-white font-display font-medium mt-1 text-xs md:text-base">{project.area}</div>
                  </div>
                  <div className="w-[1px] h-8 bg-white/20" />
                  <button
                    className="group flex items-center gap-3 text-[var(--champagne)] text-xs tracking-[0.2em] uppercase font-medium"
                  >
                    <span>View Project</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </div>

              {/* Project number - perfectly bounded inside card */}
              <div
                className="absolute top-6 right-8 md:top-8 md:right-12 font-display font-bold opacity-10 select-none"
                style={{ fontSize: "clamp(4rem, 10vw, 10rem)", lineHeight: 1, color: "var(--champagne)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
