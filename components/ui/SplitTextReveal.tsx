"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/utils";

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: Element | null;
}

export default function SplitTextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.05,
  trigger,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const container = containerRef.current;
    if (!container) return;

    const words = container.querySelectorAll(".split-word");
    const ctx = gsap.context(() => {
      gsap.from(words, {
        opacity: 0,
        y: "100%",
        duration: 0.8,
        stagger,
        delay,
        ease: "power3.out",
        scrollTrigger: trigger
          ? {
              trigger: trigger,
              start: "top 80%",
              toggleActions: "play none none reverse",
            }
          : undefined,
      });
    }, container);

    return () => ctx.revert();
  }, [delay, stagger, trigger]);

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="split-word inline-block mr-[0.25em] overflow-hidden">
          <span className="inline-block">{word}</span>
        </span>
      ))}
    </div>
  );
}
