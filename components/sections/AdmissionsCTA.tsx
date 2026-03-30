"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import MagneticButton from "@/components/ui/MagneticButton";

const steps = [
  { number: "1", label: "Submit Form" },
  { number: "2", label: "Assessment" },
  { number: "3", label: "Enrolment" },
];

export default function AdmissionsCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const meshRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    gsap.fromTo(
      contentRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    // Animated gradient mesh
    if (meshRef.current) {
      gsap.to(meshRef.current, {
        backgroundPosition: "200% 200%",
        duration: 8,
        ease: "none",
        repeat: -1,
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="admissions"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Animated gradient mesh background */}
      <div
        ref={meshRef}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.05) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(10,22,40,1) 0%, rgba(17,28,48,0.95) 100%)",
          backgroundSize: "200% 200%",
        }}
      />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="font-space-mono text-accent text-xs tracking-[0.3em] uppercase mb-6">
          Admissions Open
        </p>

        <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-foreground font-bold mb-6 leading-tight">
          Begin Your Child&#39;s Journey
        </h2>

        <p className="font-dm-sans text-foreground/60 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Applications for 2025–2026 are now open. Secure your place at one of the UK&#39;s most prestigious international schools.
        </p>

        <div className="mb-12">
          <MagneticButton className="bg-accent hover:bg-accent-light text-primary font-dm-sans font-bold px-12 py-4 rounded-full text-lg transition-all duration-300 shadow-xl shadow-accent/30 animate-pulse-gold">
            Apply Now
          </MagneticButton>
        </div>

        {/* 3-step process */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 mb-10">
          {steps.map((step, i) => (
            <div key={step.number} className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-accent/40 flex items-center justify-center">
                  <span className="font-playfair text-accent font-bold text-sm">{step.number}</span>
                </div>
                <span className="font-dm-sans text-foreground/70 text-sm">{step.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block w-16 h-px bg-gradient-to-r from-accent/40 to-accent/10 mx-4" />
              )}
            </div>
          ))}
        </div>

        {/* Deadline badge */}
        <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-full">
          <span className="text-base">🗓</span>
          <span className="font-dm-sans text-foreground/70 text-sm">
            Next Intake: <span className="text-accent font-semibold">September 2025</span>
          </span>
        </div>
      </div>
    </section>
  );
}
