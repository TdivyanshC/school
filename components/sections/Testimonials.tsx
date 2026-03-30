"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const testimonials = [
  {
    quote:
      "UK Elite International has transformed my daughter's confidence and academic performance. The personalised attention from teachers and the world-class facilities make it truly exceptional.",
    name: "Sarah Mitchell",
    role: "Parent",
    initials: "SM",
  },
  {
    quote:
      "The IB programme here opened doors I never imagined possible. I received offers from 4 Russell Group universities. The support from the careers team was invaluable throughout the process.",
    name: "James Al-Rashid",
    role: "Student, Class of 2024",
    initials: "JA",
  },
  {
    quote:
      "In my 15 years of teaching, I have never experienced a school as committed to both innovation and tradition. The resources, professional development, and collaborative culture are unmatched.",
    name: "Dr. Emily Chen",
    role: "Head of Science",
    initials: "EC",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;

    gsap.fromTo(
      cardsRef.current.children,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-space-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">
            Testimonials
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-foreground font-bold">
            Voices of Our Community
          </h2>
        </div>

        {/* Testimonial cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="group glass-card rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:border-accent/30 relative overflow-hidden"
            >
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                {/* Quote mark */}
                <div className="font-playfair text-6xl text-accent/20 leading-none mb-4">
                  &ldquo;
                </div>

                {/* Quote text */}
                <p className="font-dm-sans text-foreground/70 text-sm leading-relaxed mb-8">
                  {testimonial.quote}
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30">
                    <span className="font-playfair text-accent text-sm font-bold">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-dm-sans text-foreground font-semibold text-sm">
                      {testimonial.name}
                    </p>
                    <p className="font-dm-sans text-accent/70 text-xs">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
