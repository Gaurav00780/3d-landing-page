"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef    = useRef<HTMLDivElement>(null);
  const rafRef    = useRef<number>(0);
  const mouseRef  = useRef({ x: -200, y: -200 });
  const cursorPos = useRef({ x: -200, y: -200 });
  const dotPos    = useRef({ x: -200, y: -200 });
  const isMoving  = useRef(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    // Bail on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.style.cursor = "none";

    const cursor = cursorRef.current;
    const dot    = dotRef.current;
    if (!cursor || !dot) return;

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;

      // Resume RAF if it was paused
      if (!isMoving.current) {
        isMoving.current = true;
        rafRef.current = requestAnimationFrame(tick);
      }

      // Pause RAF after 2s of no movement
      clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        isMoving.current = false;
      }, 2000);
    };

    const tick = () => {
      if (!isMoving.current) return; // stop loop when idle

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      dotPos.current.x += (mx - dotPos.current.x) * 0.28;
      dotPos.current.y += (my - dotPos.current.y) * 0.28;
      dot.style.transform = `translate3d(${dotPos.current.x - 3}px, ${dotPos.current.y - 3}px, 0)`;

      cursorPos.current.x += (mx - cursorPos.current.x) * 0.1;
      cursorPos.current.y += (my - cursorPos.current.y) * 0.1;
      cursor.style.transform = `translate3d(${cursorPos.current.x - 16}px, ${cursorPos.current.y - 16}px, 0)`;

      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafRef.current);
      clearTimeout(idleTimer.current);
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-8 h-8 border border-white/40 rounded-full pointer-events-none z-[9999] mix-blend-difference will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference will-change-transform"
      />
    </>
  );
}
