"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/* ── Config ── */
// Load every 4th frame → 48 frames instead of 192
// Reduces bandwidth from ~670MB to ~168MB, animation still smooth
const TOTAL_FRAMES = 192;
const SPARSE_STEP  = 4;
const SPARSE_FRAMES = Math.ceil(TOTAL_FRAMES / SPARSE_STEP); // 48 frames
const FRAME_PATH = "/hero-frames/frame_";
const FRAME_EXT  = ".png";

const pad      = (n: number) => String(n).padStart(6, "0");
const frameUrl = (i: number) => `${FRAME_PATH}${pad(i)}${FRAME_EXT}`;

// Map scroll progress → nearest loaded frame
const progressToFrame = (progress: number) => {
  const target = Math.floor(progress * (TOTAL_FRAMES - 1));
  return Math.min(Math.round(target / SPARSE_STEP) * SPARSE_STEP, TOTAL_FRAMES - SPARSE_STEP);
};

const COPY_SEQUENCE = [
  { text: "AUREON",                       type: "title"  as const, start: 0,  end: 15 },
  { text: "Some structures are built.",   type: "line"   as const, start: 12, end: 26 },
  { text: "Others are summoned.",         type: "line"   as const, start: 23, end: 36 },
  { text: "Private worlds.",              type: "accent" as const, start: 33, end: 46 },
  { text: "Suspended beyond expectation.", type: "line"  as const, start: 43, end: 58 },
];

// Throttle: only draw if frame changed
let lastDrawnFrame = -1;

export default function HeroSection() {
  const sectionRef   = useRef<HTMLElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const overlayRef   = useRef<HTMLDivElement>(null);
  const bloomRef     = useRef<HTMLDivElement>(null);
  const copyRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const finalTextRef = useRef<HTMLDivElement>(null);
  const fogRef       = useRef<HTMLDivElement>(null);
  const cloudBackRef  = useRef<HTMLDivElement>(null);
  const cloudMidRef   = useRef<HTMLDivElement>(null);
  const cloudForeRef  = useRef<HTMLDivElement>(null);
  const cloudUltraRef = useRef<HTMLDivElement>(null);
  const transitionCloud1Ref = useRef<HTMLDivElement>(null);
  const transitionCloud2Ref = useRef<HTMLDivElement>(null);
  // Only store the sparse set of frames
  const images       = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrame = useRef(0);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [loadProgress, setLoadProgress] = useState(0);

  const drawFrame = useCallback((index: number) => {
    if (index === lastDrawnFrame) return; // skip duplicate draws
    const canvas = canvasRef.current;
    const img    = images.current[index];
    if (!canvas || !img) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
    lastDrawnFrame = index;
  }, []);

  /* ── Canvas resize + SPARSE frame preload ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let resizeRaf = 0;
    const resize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
        drawFrame(currentFrame.current);
      });
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let cancelled = false;

    // Build sparse index array (every 4th frame: 0, 4, 8 … 188)
    const sparseIndices = Array.from(
      { length: SPARSE_FRAMES },
      (_, k) => k * SPARSE_STEP
    );

    // Phase 1 essential keyframes (8 keyframes)
    const keyframes = sparseIndices.filter((_, i) => i % 6 === 0);

    const preloadProgressive = async () => {
      let phase1LoadedCount = 0;
      const totalPhase1 = keyframes.length;

      const loadKeyframe = (index: number): Promise<void> =>
        new Promise((resolve) => {
          if (cancelled || images.current[index]) {
            resolve();
            return;
          }
          const img = new Image();
          img.decoding = "async";
          img.onload = () => {
            if (cancelled) { resolve(); return; }
            images.current[index] = img;
            phase1LoadedCount++;
            const pct = Math.round((phase1LoadedCount / totalPhase1) * 100);
            setLoadProgress(Math.min(pct, 99));
            window.dispatchEvent(new CustomEvent("hero-progress", { detail: { percent: Math.min(pct, 99) } }));
            if (index === currentFrame.current) drawFrame(index);
            resolve();
          };
          img.onerror = () => resolve();
          img.src = frameUrl(index);
        });

      // Load Phase 1 keyframes first to unblock user interaction
      await Promise.all(keyframes.map(loadKeyframe));
      if (cancelled) return;

      // Draw initial frame and unblock site preloader
      drawFrame(0);
      setLoadProgress(100);
      window.dispatchEvent(new CustomEvent("hero-progress", { detail: { percent: 100 } }));

      // Phase 2: Load the remaining sparse frames in the background
      const remaining = sparseIndices.filter(idx => !images.current[idx]);

      const loadBackgroundFrame = (index: number): Promise<void> =>
        new Promise((resolve) => {
          if (cancelled || images.current[index]) { resolve(); return; }
          const img = new Image();
          img.decoding = "async";
          img.onload = () => {
            if (cancelled) { resolve(); return; }
            images.current[index] = img;
            if (index === currentFrame.current) drawFrame(index);
            resolve();
          };
          img.onerror = () => resolve();
          img.src = frameUrl(index);
        });

      // Load in batches of 2 during browser idle times to prevent stuttering
      const BATCH_SIZE = 2;
      for (let i = 0; i < remaining.length; i += BATCH_SIZE) {
        if (cancelled) return;
        await new Promise<void>((resolve) => {
          const loadBatch = () => {
            const batch = remaining.slice(i, i + BATCH_SIZE);
            Promise.all(batch.map(loadBackgroundFrame)).then(() => resolve());
          };

          if ("requestIdleCallback" in window) {
            requestIdleCallback(loadBatch, { timeout: 2000 });
          } else {
            setTimeout(loadBatch, 50);
          }
        });
      }
    };

    preloadProgressive();

    return () => {
      cancelled = true;
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener("resize", resize);
    };
  }, [drawFrame]);

  /* ── Scroll-driven animation ── */
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const wrapper = document.getElementById("hero-root");
    const section  = sectionRef.current;
    if (!wrapper || !section) return;

    const ctx = gsap.context(() => {
      // Smoothly animated proxy object to interpolate discrete mouse wheel scroll jumps
      const scrollProxy = { progress: 0 };
      gsap.to(scrollProxy, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.3, // Numerical scrub creates a gorgeous fluid kinetic glide
        },
        onUpdate: () => {
          const targetIndex = progressToFrame(scrollProxy.progress);

          // Find closest loaded sparse frame
          let bestIndex = targetIndex;
          if (!images.current[targetIndex]) {
            for (let offset = SPARSE_STEP; offset < TOTAL_FRAMES; offset += SPARSE_STEP) {
              const lo = targetIndex - offset;
              const hi = targetIndex + offset;
              if (lo >= 0 && images.current[lo])          { bestIndex = lo; break; }
              if (hi < TOTAL_FRAMES && images.current[hi]) { bestIndex = hi; break; }
            }
          }

          if (bestIndex !== currentFrame.current) {
            currentFrame.current = bestIndex;
            drawFrame(bestIndex);
          }
        },
      });

      if (bloomRef.current) {
        gsap.fromTo(bloomRef.current,
          { opacity: 0.05 },
          {
            opacity: 0.45, ease: "none",
            scrollTrigger: {
              trigger: wrapper, start: "top top", end: "55% bottom", scrub: 1.2,
            },
          }
        );
      }

      if (cloudBackRef.current && cloudMidRef.current && cloudForeRef.current && cloudUltraRef.current && fogRef.current) {
        const cloudTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper, start: "55% top", end: "95% top", scrub: 1.5, // Fluid cloud transition glide
          },
        });
        cloudTl.fromTo(cloudBackRef.current,  { y: "100vh", opacity: 0 }, { y: "-150vh", opacity: 0.8, duration: 1.5, ease: "none" }, 0);
        cloudTl.fromTo(cloudMidRef.current,   { y: "100vh", opacity: 0 }, { y: "-180vh", opacity: 0.9, duration: 1.5, ease: "none" }, 0.15);
        cloudTl.fromTo(cloudForeRef.current,  { y: "110vh", opacity: 0 }, { y: "-220vh", opacity: 1,   duration: 1.5, ease: "none" }, 0.3);
        cloudTl.fromTo(cloudUltraRef.current, { y: "120vh", opacity: 0 }, { y: "-260vh", opacity: 1,   duration: 1.5, ease: "none" }, 0.45);
        cloudTl.fromTo(fogRef.current,        { opacity: 0 },             { opacity: 1, duration: 1, ease: "power2.in" }, 0.8);
      }

      if (finalTextRef.current) {
        gsap.fromTo(finalTextRef.current,
          { opacity: 0, y: 80, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1, ease: "power3.out",
            scrollTrigger: {
              trigger: wrapper, start: "75% top", end: "95% top", scrub: 1.2, // Smooth kinetic fade-in for final text
            },
          }
        );
      }

      if (transitionCloud1Ref.current) {
        gsap.set(transitionCloud1Ref.current, { x: "10%", y: "20%", opacity: 0 });
        gsap.to(transitionCloud1Ref.current, {
          x: "-10%",
          y: "-15%",
          scrollTrigger: {
            trigger: wrapper,
            start: "66.6% top",
            end: "100% top",
            scrub: 1.2,
          },
        });
        gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "66.6% top",
            end: "98% top",
            scrub: 1,
          },
        })
        .to(transitionCloud1Ref.current, { opacity: 0.85, duration: 0.4, ease: "power1.out" })
        .to(transitionCloud1Ref.current, { opacity: 0, duration: 0.4, ease: "power1.in" }, 0.6);
      }

      if (transitionCloud2Ref.current) {
        gsap.set(transitionCloud2Ref.current, { x: "-10%", y: "25%", opacity: 0 });
        gsap.to(transitionCloud2Ref.current, {
          x: "10%",
          y: "-20%",
          scrollTrigger: {
            trigger: wrapper,
            start: "66.6% top",
            end: "100% top",
            scrub: 1.6,
          },
        });
        gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "66.6% top",
            end: "98% top",
            scrub: 1,
          },
        })
        .to(transitionCloud2Ref.current, { opacity: 0.75, duration: 0.45, ease: "power1.out" })
        .to(transitionCloud2Ref.current, { opacity: 0, duration: 0.45, ease: "power1.in" }, 0.55);
      }

      copyRefs.current.forEach((el, i) => {
        if (!el) return;
        const { start, end } = COPY_SEQUENCE[i];
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start:   `${start}% top`,
            end:     `${end}% top`,
            scrub:   1,
          },
        });
        const entries = [
          { rotationX: 10,  rotationY: -5  },
          { rotationX: -5,  rotationY:  5  },
          { rotationX:  5,  rotationY: -10 },
          { rotationX:  0,  rotationY:  10 },
          { rotationX: -10, rotationY:   0 },
        ];
        const entry = entries[i % entries.length];
        if (i === 4) {
          tl.fromTo(el, { opacity: 0, z: -1000, x: "20vw", scale: 0.8, ...entry }, { opacity: 1, z: 0, x: 0, scale: 1, rotationX: 0, rotationY: 0, duration: 0.4, ease: "power2.out" });
          tl.to(el, { opacity: 0, z: 800, x: "-100vw", scale: 1.5, rotationY: -30, duration: 0.6, ease: "power2.in" });
        } else {
          tl.fromTo(el, { opacity: 0, z: -1500, scale: 0.6, ...entry }, { opacity: 1, z: 0, scale: 1, rotationX: 0, rotationY: 0, duration: 0.4, ease: "power2.out" });
          tl.to(el, { opacity: 0, z: 1500, scale: 2.5, duration: 0.6, ease: "power2.in" });
        }
      });
    }, section);

    return () => ctx.revert();
  }, [drawFrame]);

  /* ── Page load entrance ── */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({ delay: 2.0 });
    if (overlayRef.current) {
      tl.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 1.6 }, 0);
    }
    if (copyRefs.current[0]) {
      tl.fromTo(copyRefs.current[0], { opacity: 0, y: 60, scale: 0.88 }, { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: "power3.out" }, 0.2);
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="sticky top-0 w-full h-screen overflow-hidden"
      style={{ zIndex: 10 }}
      aria-label="Hero – Scroll to explore"
    >
      {/* Frame canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      {/* Cinematic vignette */}
      <div
        ref={overlayRef}
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: `
            linear-gradient(180deg, rgba(23,19,15,0.3) 0%, rgba(23,19,15,0.0) 30%, rgba(23,19,15,0.0) 60%, rgba(23,19,15,0.45) 100%),
            linear-gradient(90deg, rgba(23,19,15,0.2) 0%, transparent 25%, transparent 75%, rgba(23,19,15,0.2) 100%)
          `,
        }}
        aria-hidden="true"
      />

      {/* Golden bloom */}
      <div
        ref={bloomRef}
        className="absolute inset-0 pointer-events-none z-[3]"
        style={{ background: "radial-gradient(ellipse 65% 45% at 50% 25%, rgba(200,169,106,0.18) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Dense Fog Layer */}
      <div
        ref={fogRef}
        className="absolute inset-0 pointer-events-none z-[4] opacity-0"
        style={{ background: "var(--background)" }}
        aria-hidden="true"
      />

      {/* Clouds Overlay Container */}
      <div className="absolute inset-0 pointer-events-none z-[5] overflow-visible" style={{ mixBlendMode: "screen" }}>
        <div ref={cloudBackRef}  className="absolute inset-0" style={{ mixBlendMode: "screen", filter: "blur(8px)" }}>
          <div className="w-full h-[200vh]" style={{ background: "radial-gradient(ellipse 120% 80% at 50% 30%, rgba(255,255,255,0.95) 0%, rgba(240,235,225,0.7) 40%, transparent 75%)" }} />
        </div>
        <div ref={cloudMidRef}   className="absolute inset-0" style={{ mixBlendMode: "screen", filter: "blur(4px)" }}>
          <div className="w-full h-[200vh]" style={{ background: "radial-gradient(ellipse 140% 90% at 30% 50%, rgba(255,255,255,0.9) 0%, rgba(245,240,230,0.6) 45%, transparent 80%)" }} />
        </div>
        <div ref={cloudForeRef}  className="absolute inset-0" style={{ mixBlendMode: "screen", filter: "blur(2px)" }}>
          <div className="w-full h-[200vh]" style={{ background: "radial-gradient(ellipse 160% 100% at 70% 40%, rgba(255,255,255,0.85) 0%, rgba(248,243,233,0.5) 50%, transparent 80%)" }} />
        </div>
        <div ref={cloudUltraRef} className="absolute inset-0" style={{ mixBlendMode: "screen" }}>
          <div className="w-full h-[200vh]" style={{ background: "radial-gradient(ellipse 200% 120% at 50% 60%, rgba(255,255,255,0.8) 0%, rgba(250,245,235,0.4) 55%, transparent 85%)" }} />
        </div>
      </div>

      {/* Volumetric Transition Clouds (Z-index 5, behind copy z-6/7/8) */}
      <div
        ref={transitionCloud1Ref}
        className="absolute inset-0 pointer-events-none z-[5]"
        style={{
          backgroundImage: "url('/images/cloud-overlay.png')",
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
          backgroundRepeat: "no-repeat",
          mixBlendMode: "screen",
          filter: "blur(2px) brightness(1.15)",
          transform: "scale(1.5)",
          willChange: "transform, opacity",
        }}
      />
      <div
        ref={transitionCloud2Ref}
        className="absolute inset-0 pointer-events-none z-[5]"
        style={{
          backgroundImage: "url('/images/cloud-overlay.png')",
          backgroundSize: "cover",
          backgroundPosition: "30% bottom",
          backgroundRepeat: "no-repeat",
          mixBlendMode: "screen",
          filter: "blur(4px) brightness(1.2) contrast(1.1)",
          transform: "scaleX(-1) scale(1.6) rotate(5deg)",
          willChange: "transform, opacity",
        }}
      />

      {/* Copy Sequence Container */}
      <div
        className="absolute inset-0 z-[6] flex items-center justify-center pointer-events-none"
        style={{ perspective: "1200px" }}
        aria-hidden="true"
      >
        {COPY_SEQUENCE.map((item, i) => (
          <div
            key={i}
            ref={(el) => { copyRefs.current[i] = el; }}
            className="absolute text-center"
            style={{ opacity: 0, transformStyle: "preserve-3d", willChange: "transform, opacity" }}
          >
            {item.type === "title"  && <div className="text-hero text-white font-display font-bold tracking-[-0.07em] drop-shadow-[0_2px_40px_rgba(0,0,0,0.6)]">{item.text}</div>}
            {item.type === "line"   && <div className="text-[clamp(1.5rem,4vw,3.5rem)] text-white/90 font-display font-light tracking-[-0.03em] drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]">{item.text}</div>}
            {item.type === "accent" && <div className="text-[clamp(2rem,5vw,5rem)] font-editorial italic text-[var(--champagne)] drop-shadow-[0_2px_30px_rgba(200,169,106,0.6)]">{item.text}</div>}
          </div>
        ))}
      </div>

      {/* Final Text Block */}
      <div
        ref={finalTextRef}
        className="absolute bottom-24 md:bottom-28 lg:bottom-32 left-0 right-0 z-[7] px-8 md:px-16 lg:px-24 opacity-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="max-w-3xl">
          <p className="text-section-label text-[var(--champagne)] mb-4">01 — Private Architectural Worlds</p>
          <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-display font-bold text-[var(--ink)] leading-[0.9] tracking-[-0.05em] mb-6">
            Where precision<br />becomes emotion.
          </h2>
          <p className="font-editorial italic text-[clamp(1rem,1.5vw,1.2rem)] text-[var(--muted-ink)] max-w-lg leading-relaxed">
            Every line drawn here carries the weight of intention. Every space — a world unto itself.
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-[8] flex flex-col items-center gap-2 opacity-60">
        <div className="text-[9px] tracking-[0.25em] uppercase text-white font-medium rotate-90 origin-center whitespace-nowrap">Scroll</div>
        <div className="w-[1px] h-12 bg-white/40 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-white animate-drift" />
        </div>
      </div>
    </section>
  );
}
