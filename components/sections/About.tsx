"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const stats = [
  { value: 2400, suffix: "+", label: "Students" },
  { value: 180, suffix: "+", label: "Faculty" },
  { value: 25, suffix: "+", label: "Years" },
  { value: 48, suffix: "", label: "Nationalities" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate stats on scroll
    statRefs.current.forEach((el, i) => {
      if (!el) return;
      const target = stats[i].value;

      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.fromTo(
            { val: 0 },
            { val: target },
            {
              val: target,
              duration: 2,
              ease: "power2.out",
              onUpdate: function () {
                const current = Math.floor(this.targets()[0].val);
                if (el) el.textContent = current.toLocaleString() + stats[i].suffix;
              },
            }
          );
        },
      });
    });

    // Fade in content
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-primary"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left — Stats */}
        <div className="grid grid-cols-2 gap-8">
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center md:text-left">
              <span
                ref={(el) => { statRefs.current[i] = el; }}
                className="font-playfair text-5xl md:text-6xl font-bold gold-gradient block mb-2"
              >
                0{stat.suffix}
              </span>
              <span className="font-dm-sans text-foreground/50 text-sm tracking-wider uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Right — Mission text */}
        <div ref={contentRef} className="relative" style={{ opacity: 0 }}>
          {/* Gold accent line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent-light to-transparent hidden md:block" />

          <div className="md:pl-8">
            <p className="font-space-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">
              Our Mission
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-foreground font-bold mb-6 leading-tight">
              Excellence Without Exception
            </h2>
            <div className="space-y-4">
              <p className="font-dm-sans text-foreground/60 leading-relaxed">
                At UK Elite International School, we believe every child has the potential for greatness.
                Our holistic approach to education nurtures not just academic brilliance, but character,
                creativity, and compassion.
              </p>
              <p className="font-dm-sans text-foreground/60 leading-relaxed">
                Rooted in UK educational standards and enriched by our global community of 48 nationalities,
                we prepare students to become confident, innovative global citizens ready to lead in an
                ever-changing world.
              </p>
              <p className="font-dm-sans text-foreground/60 leading-relaxed">
                With world-class facilities, dedicated faculty, and a curriculum that balances tradition
                with innovation, we create an environment where excellence is not just expected —
                it&#39;s inevitable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
