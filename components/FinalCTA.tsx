"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const PARTICLE_COUNT = 25; // reduced from 60 for performance

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const particlesRef = useRef<Array<{
    x: number; y: number; vx: number; vy: number;
    size: number; opacity: number; life: number; maxLife: number;
  }>>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Initialize particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particlesRef.current.push({
        x: Math.random() * (canvas.width || 800),
        y: Math.random() * (canvas.height || 600),
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.5 - 0.15,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5,
        life: Math.random() * 100,
        maxLife: 80 + Math.random() * 60,
      });
    }

    let isVisible = false;

    const animate = () => {
      if (!isVisible) { rafRef.current = 0; return; } // pause when off-screen
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        if (p.life > p.maxLife || p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
          p.x = Math.random() * canvas.width;
          p.y = canvas.height + 10;
          p.life = 0;
          p.maxLife = 80 + Math.random() * 60;
        }

        const lifeRatio = p.life / p.maxLife;
        const alpha = p.opacity * Math.sin(lifeRatio * Math.PI);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = lifeRatio > 0.5 ? "#C8A96A" : "#8A6A3E";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    // Only run the particle loop when section is visible
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && rafRef.current === 0) {
          rafRef.current = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const section = sectionRef.current;
    if (!section || !titleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(titleRef.current!.querySelectorAll(".cta-word"), {
        opacity: 0,
        y: 50,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none reverse",
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", interest: "", message: "" });
    }, 3000);
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="cta"
        className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden py-40"
        style={{ background: "var(--background)" }}
        aria-label="Final Call to Action"
      >
        {/* Particle canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        />

        {/* Radial gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(200,169,106,0.06) 0%, transparent 70%)",
          }}
        />

        <div ref={titleRef} className="relative z-10 text-center px-8 md:px-16 max-w-5xl mx-auto">
          <div className="cta-word text-section-label mb-8">08 — Begin</div>

          <h2 className="text-[clamp(3.5rem,9vw,9rem)] font-display font-bold text-[var(--ink)] tracking-[-0.06em] leading-[0.82] mb-8">
            {"Your world".split(" ").map((word, i) => (
              <span key={i} className="cta-word inline-block mr-[0.2em]">{word}</span>
            ))}
            <br />
            <span className="cta-word font-editorial italic" style={{ color: "var(--champagne)" }}>
              awaits.
            </span>
          </h2>

          <p className="cta-word font-editorial italic text-[var(--muted-ink)] text-[clamp(1rem,1.8vw,1.3rem)] max-w-xl mx-auto leading-relaxed mb-12">
            A private consultation. No forms. No waiting rooms. Just a conversation about what you imagine and what we can make real.
          </p>

          <div className="cta-word flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="open-consultation-modal"
              onClick={() => setIsModalOpen(true)}
              className="group relative px-10 py-4 rounded-full overflow-hidden font-display font-medium text-sm tracking-[0.15em] uppercase transition-all duration-500"
              style={{ background: "var(--ink)", color: "var(--cloud)" }}
            >
              <span className="relative z-10">Begin Consultation</span>
              <div
                className="absolute inset-0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ background: "var(--champagne)" }}
              />
            </button>

            <button className="flex items-center gap-3 text-[var(--muted-ink)] text-sm tracking-[0.15em] uppercase font-medium hover:text-[var(--ink)] transition-colors duration-300">
              <div className="w-8 h-[1px]" style={{ background: "currentColor" }} />
              View Anthology
            </button>
          </div>
        </div>

        {/* Footer info */}
        <div className="absolute bottom-12 left-0 right-0 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-section-label opacity-40">© AUREON MMXXIV</div>
          <div className="flex items-center gap-8">
            {["Privacy", "Terms", "Contact"].map((item) => (
              <button
                key={item}
                className="text-section-label opacity-40 hover:opacity-70 transition-opacity duration-300"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="text-section-label opacity-40">Private Architectural Worlds</div>
        </div>
      </section>

      {/* Consultation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4"
            style={{ background: "rgba(23,19,15,0.85)", backdropFilter: "blur(20px)" }}
            onClick={(e) => { if (e.target === e.currentTarget) setIsModalOpen(false); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-10"
              style={{ background: "var(--surface)", border: "1px solid rgba(138,106,62,0.2)" }}
            >
              {/* Close button */}
              <button
                id="close-consultation-modal"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 hover:bg-[rgba(138,106,62,0.1)]"
                style={{ borderColor: "rgba(138,106,62,0.2)" }}
                aria-label="Close modal"
              >
                <span className="text-[var(--muted-ink)] text-lg leading-none">×</span>
              </button>

              {!isSubmitted ? (
                <>
                  <div className="mb-8">
                    <div className="text-section-label mb-3">Private Consultation</div>
                    <h3 className="text-[clamp(2rem,4vw,3rem)] font-display font-bold text-[var(--ink)] tracking-[-0.04em] leading-[0.9]">
                      Begin your<br />
                      <span className="font-editorial italic" style={{ color: "var(--champagne)" }}>conversation.</span>
                    </h3>
                    <p className="font-editorial italic text-[var(--muted-ink)] mt-4">
                      This is not a form. It is the beginning of something that will outlast us both.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-section-label block mb-2">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-[var(--ink)] transition-all duration-300 outline-none"
                          style={{
                            background: "var(--mist)",
                            border: "1px solid transparent",
                          }}
                          onFocus={(e) => { e.target.style.borderColor = "var(--champagne)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "transparent"; }}
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="text-section-label block mb-2">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-[var(--ink)] transition-all duration-300 outline-none"
                          style={{
                            background: "var(--mist)",
                            border: "1px solid transparent",
                          }}
                          onFocus={(e) => { e.target.style.borderColor = "var(--champagne)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "transparent"; }}
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-section-label block mb-2">Phone (Optional)</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-[var(--ink)] transition-all duration-300 outline-none"
                          style={{
                            background: "var(--mist)",
                            border: "1px solid transparent",
                          }}
                          onFocus={(e) => { e.target.style.borderColor = "var(--champagne)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "transparent"; }}
                          placeholder="+1 000 000 0000"
                        />
                      </div>
                      <div>
                        <label className="text-section-label block mb-2">Primary Interest</label>
                        <select
                          value={formData.interest}
                          onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                          className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-[var(--ink)] transition-all duration-300 outline-none appearance-none"
                          style={{
                            background: "var(--mist)",
                            border: "1px solid transparent",
                          }}
                          onFocus={(e) => { e.target.style.borderColor = "var(--champagne)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "transparent"; }}
                        >
                          <option value="">Select service</option>
                          <option value="acquire">Private Acquisition</option>
                          <option value="design">Bespoke Design</option>
                          <option value="curate">Portfolio Curation</option>
                          <option value="membership">Private Membership</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-section-label block mb-2">Your Vision</label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-[var(--ink)] transition-all duration-300 outline-none resize-none"
                        style={{
                          background: "var(--mist)",
                          border: "1px solid transparent",
                        }}
                        onFocus={(e) => { e.target.style.borderColor = "var(--champagne)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "transparent"; }}
                        placeholder="Tell us what you imagine..."
                      />
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                      <button
                        type="submit"
                        id="submit-consultation"
                        className="flex-1 py-4 rounded-full font-display font-semibold text-sm tracking-[0.15em] uppercase text-white transition-all duration-300 hover:opacity-90"
                        style={{ background: "linear-gradient(135deg, var(--ink) 0%, var(--bronze) 100%)" }}
                      >
                        Send Enquiry
                      </button>
                    </div>

                    <p className="text-section-label text-center" style={{ color: "var(--stone)" }}>
                      We respond within 24 hours. All conversations are strictly confidential.
                    </p>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                    style={{ background: "rgba(200,169,106,0.15)", border: "1px solid var(--champagne)" }}
                  >
                    <span className="text-[var(--champagne)] text-2xl">✓</span>
                  </div>
                  <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-display font-bold text-[var(--ink)] tracking-[-0.04em] mb-4">
                    Received.
                  </h3>
                  <p className="font-editorial italic text-[var(--muted-ink)] text-lg">
                    Your world begins here.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
