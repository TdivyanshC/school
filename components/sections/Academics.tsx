"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { BookOpen, GraduationCap, Award, Globe, ChevronDown, ArrowRight } from "lucide-react";

const programmes = [
  {
    title: "Primary School",
    subtitle: "Ages 4–11",
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
    description:
      "A nurturing foundation where curiosity thrives. Our primary programme builds strong literacy, numeracy, and critical thinking skills through engaging, enquiry-based learning.",
    subjects: ["English", "Mathematics", "Science", "Computing", "Art & Design", "Music", "PE"],
    color: "from-amber-500 to-yellow-400",
    accentColor: "border-amber-500/30",
    glowColor: "hover:shadow-amber-500/20",
  },
  {
    title: "Secondary School",
    subtitle: "Ages 11–16 · GCSE Pathway",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
    description:
      "Rigorous academic preparation combined with character development. Students follow the Cambridge IGCSE pathway while exploring their passions through diverse enrichment programmes.",
    subjects: ["IGCSE Sciences", "Mathematics", "English Literature", "History", "Languages", "Computer Science", "Business Studies"],
    color: "from-blue-500 to-cyan-400",
    accentColor: "border-blue-500/30",
    glowColor: "hover:shadow-blue-500/20",
  },
  {
    title: "Sixth Form",
    subtitle: "Ages 16–18 · A-Levels & IB",
    icon: Award,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop",
    description:
      "The bridge to world-class universities. Our Sixth Form offers both A-Level and International Baccalaureate pathways, ensuring every student finds their route to success.",
    subjects: ["A-Level Mathematics", "Further Maths", "Physics", "Chemistry", "Economics", "Psychology", "IB Diploma"],
    color: "from-purple-500 to-violet-400",
    accentColor: "border-purple-500/30",
    glowColor: "hover:shadow-purple-500/20",
  },
  {
    title: "International Foundation",
    subtitle: "UK University Preparation",
    icon: Globe,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop",
    description:
      "A dedicated programme for international students seeking entry to top UK universities. Combines academic preparation with English language mastery and cultural immersion.",
    subjects: ["Academic English", "IELTS Prep", "Study Skills", "UK Culture", "Research Methods", "Personal Statement", "University Applications"],
    color: "from-emerald-500 to-teal-400",
    accentColor: "border-emerald-500/30",
    glowColor: "hover:shadow-emerald-500/20",
  },
];

export default function Academics() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const toggleProgram = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="academics"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-primary overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-space-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">
            Programmes
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-foreground font-bold mb-6">
            Academic Pathways
          </h2>
          <p className="font-dm-sans text-foreground/60 text-lg max-w-2xl mx-auto leading-relaxed">
            From foundational learning to world-class university preparation, we offer comprehensive educational pathways tailored to every stage of your child's journey.
          </p>
        </div>

        {/* Programme cards - Accordion style */}
        <div className="space-y-4">
          {programmes.map((programme, index) => {
            const Icon = programme.icon;
            const isActive = activeIndex === index;

            return (
              <div
                key={programme.title}
                className={`group relative rounded-2xl transition-all duration-500 ${
                  isActive ? 'bg-surface/80' : 'bg-surface/40 hover:bg-surface/60'
                } ${programme.accentColor} border backdrop-blur-sm overflow-hidden`}
              >
                {/* Color bar at top */}
                <div className={`h-1 bg-gradient-to-r ${programme.color}`} />

                <div className="flex flex-col lg:flex-row">
                  {/* Image section */}
                  <div className="lg:w-64 h-48 lg:h-auto relative overflow-hidden lg:overflow-visible">
                    <Image
                      src={programme.image}
                      alt={programme.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 256px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent lg:hidden" />
                  </div>

                  {/* Main content */}
                  <div className="flex-1">
                    <button
                      onClick={() => toggleProgram(index)}
                      className="w-full p-6 md:p-8 flex items-center justify-between gap-4 text-left"
                    >
                      <div className="flex items-center gap-5">
                        {/* Icon */}
                        <div className={`relative w-14 h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br ${programme.color} flex items-center justify-center shrink-0 shadow-lg`}>
                          <Icon className="w-7 h-7 md:w-8 md:h-8 text-primary" />
                        </div>

                        <div>
                          <h3 className="font-playfair text-xl md:text-2xl text-foreground font-bold group-hover:text-white transition-colors">
                            {programme.title}
                          </h3>
                          <span className="font-space-mono text-foreground/50 text-xs tracking-wider">
                            {programme.subtitle}
                          </span>
                        </div>
                      </div>

                      {/* Chevron */}
                      <ChevronDown
                        className={`w-6 h-6 text-accent transition-transform duration-300 ${
                          isActive ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Expanded content */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        isActive ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-6 md:px-8 pb-6 md:pb-8 pt-2">
                        {/* Description */}
                        <p className="font-dm-sans text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
                          {programme.description}
                        </p>

                        {/* Subject chips */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {programme.subjects.map((subject) => (
                            <span
                              key={subject}
                              className="px-3 py-1.5 rounded-full text-xs font-dm-sans bg-primary/50 border border-foreground/10 text-foreground/70"
                            >
                              {subject}
                            </span>
                          ))}
                        </div>

                        {/* CTA Button */}
                        <a
                          href="#"
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r ${programme.color} text-primary font-dm-sans font-semibold text-sm hover:shadow-lg ${programme.glowColor} transition-all duration-300`}
                          data-hover
                        >
                          Explore Programme
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="text-center mt-12">
          <p className="font-dm-sans text-foreground/50 text-sm">
            Not sure which pathway is right?{' '}
            <a href="#" className="text-accent hover:text-accent-light transition-colors underline underline-offset-4" data-hover>
              Speak with our admissions team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
