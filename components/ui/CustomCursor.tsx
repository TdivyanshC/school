"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth < 768) return;

    const dot = dotRef.current;
    const circle = circleRef.current;
    if (!dot || !circle) return;

    // Hide default cursor when custom cursor is active
    document.body.style.cursor = 'none';

    const xTo = gsap.quickTo(circle, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(circle, "y", { duration: 0.5, ease: "power3" });

    const onMouseMove = (e: MouseEvent) => {
      gsap.set(dot, { x: e.clientX - 6, y: e.clientY - 6, opacity: 1 });
      gsap.set(circle, { opacity: 1 });
      xTo(e.clientX - 18);
      yTo(e.clientY - 18);
    };

    const hoverTargets = document.querySelectorAll(
      'a, button, [data-hover], input, textarea, select'
    );

    const onEnter = () => {
      gsap.to(dot, { scale: 2, duration: 0.3 });
      gsap.to(circle, { scale: 1.5, duration: 0.3, borderColor: "rgba(201, 168, 76, 0.8)" });
    };

    const onLeave = () => {
      gsap.to(dot, { scale: 1, duration: 0.3 });
      gsap.to(circle, { scale: 1, duration: 0.3, borderColor: "rgba(201, 168, 76, 0.5)" });
    };

    window.addEventListener("mousemove", onMouseMove);
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.body.style.cursor = 'auto';
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{
          background: "radial-gradient(circle, #F0D080, #C9A84C)",
          boxShadow: "0 0 10px rgba(201, 168, 76, 0.6), 0 0 20px rgba(201, 168, 76, 0.3)",
          opacity: 0,
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
      <div
        ref={circleRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{
          border: "1.5px solid rgba(201, 168, 76, 0.5)",
          opacity: 0,
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
    </>
  );
}
