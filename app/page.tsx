"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Lenis from "lenis";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import FloatingNav from "@/components/FloatingNav";
import HeroSection from "@/components/HeroSection";
import SectionDivider from "@/components/SectionDivider";
import ManifestoSection from "@/components/ManifestoSection";
import AnthologySection from "@/components/AnthologySection";
import CraftSection from "@/components/CraftSection";
import SignatureAmenitiesSection from "@/components/SignatureAmenitiesSection";
import ServicesSection from "@/components/ServicesSection";
import PrivateAccessSection from "@/components/PrivateAccessSection";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      infinite: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Give the DOM time to paint, then refresh ScrollTrigger positions
    const t1 = setTimeout(() => {
      ScrollTrigger.refresh();
      lenis.resize();
    }, 500);
    const t2 = setTimeout(() => {
      ScrollTrigger.refresh();
      lenis.resize();
    }, 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Preloader />
      <FloatingNav />
      <main ref={mainRef} id="main-content" role="main">
        {/* Hero — sticky canvas spanning 450vh of scroll */}
        <div id="hero-root" style={{ height: "450vh", position: "relative" }}>
          <HeroSection />
        </div>

        <ManifestoSection />

        <SectionDivider variant="dark" />
        <AnthologySection />

        <SectionDivider />
        <CraftSection />

        <SectionDivider />
        <SignatureAmenitiesSection />

        <SectionDivider variant="dark" />
        <ServicesSection />

        <SectionDivider variant="dark" />
        <PrivateAccessSection />

        <SectionDivider />
        <FinalCTA />
      </main>
    </>
  );
}
