"use client";

import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import {
  Users,
  UserCheck,
  BookOpen,
  Bus,
  ClipboardCheck,
  FileText,
} from "lucide-react";

const portalCards = [
  {
    title: "Student Portal",
    description:
      "Access your dashboard, assignments, grades, timetable, and learning resources in one unified platform.",
    icon: Users,
    span: "md:col-span-2 md:row-span-2",
    featured: true,
  },
  {
    title: "Parent Portal",
    description: "Real-time updates, fee payments, attendance tracking, and direct teacher communication.",
    icon: UserCheck,
    span: "md:col-span-1 md:row-span-1",
    featured: false,
  },
  {
    title: "Teacher Portal",
    description: "Timetable management, assignment creation, grade submissions, and student analytics.",
    icon: BookOpen,
    span: "md:col-span-1 md:row-span-1",
    featured: false,
  },
  {
    title: "Bus Tracking",
    description: "Live GPS tracking for all school transport routes.",
    icon: Bus,
    span: "md:col-span-1 md:row-span-1",
    featured: false,
  },
  {
    title: "Attendance",
    description: "Digital attendance management with instant notifications.",
    icon: ClipboardCheck,
    span: "md:col-span-1 md:row-span-1",
    featured: false,
  },
  {
    title: "Certificates",
    description: "Digital certificate issuance and verification system.",
    icon: FileText,
    span: "md:col-span-2 md:row-span-1",
    featured: false,
  },
];

export default function Portals() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gridRef.current?.children;
    if (!cards) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    // Spotlight effect
    const handleMouseMove = (e: MouseEvent) => {
      const grid = gridRef.current;
      if (!grid) return;
      const cards = grid.children;
      Array.from(cards).forEach((card) => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (card as HTMLElement).style.setProperty("--mouse-x", `${x}px`);
        (card as HTMLElement).style.setProperty("--mouse-y", `${y}px`);
      });
    };

    const grid = gridRef.current;
    if (grid) grid.addEventListener("mousemove", handleMouseMove);

    return () => {
      if (grid) grid.removeEventListener("mousemove", handleMouseMove);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="portals"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-primary"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-space-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">
            Platform
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-foreground font-bold">
            Everything in One Platform
          </h2>
        </div>

        {/* Bento grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]"
        >
          {portalCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`group relative glass-card spotlight-card rounded-2xl p-6 md:p-8 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-accent/30 ${card.span}`}
                style={{ perspective: "1000px" }}
                data-hover
              >
                {/* Gradient glow border on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-2xl" style={{
                    background: "linear-gradient(135deg, rgba(201,168,76,0.1), transparent, rgba(201,168,76,0.05))",
                  }} />
                </div>

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-playfair text-xl text-foreground font-bold mb-2">
                      {card.title}
                    </h3>
                    <p className="font-dm-sans text-foreground/50 text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {card.featured && (
                    <div className="mt-4">
                      {/* Floating UI mockup elements */}
                      <div className="flex gap-2">
                        <div className="h-2 w-16 bg-accent/20 rounded-full" />
                        <div className="h-2 w-10 bg-accent/10 rounded-full" />
                        <div className="h-2 w-20 bg-accent/15 rounded-full" />
                      </div>
                      <div className="mt-2 flex gap-2">
                        <div className="h-8 w-20 bg-surface/80 rounded-lg border border-accent/10" />
                        <div className="h-8 w-16 bg-surface/80 rounded-lg border border-accent/10" />
                        <div className="h-8 w-24 bg-surface/80 rounded-lg border border-accent/10" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
