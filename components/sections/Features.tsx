"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import {
  MapPin,
  CreditCard,
  ClipboardList,
  Calendar,
  Megaphone,
  FileCheck,
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Bus Tracking",
    description: "Live GPS tracking of all school transport routes. Parents can monitor their child's journey in real-time with instant notifications on arrival and departure.",
    gradient: "from-red-500/20 to-orange-500/20",
  },
  {
    icon: CreditCard,
    title: "Fee Payment",
    description: "Integrated payment gateway supporting multiple payment methods. Automated invoicing, instalment plans, and complete transaction history at your fingertips.",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: ClipboardList,
    title: "Admissions",
    description: "Fully online admissions process from application to enrolment. Document submission, assessment scheduling, and real-time application status tracking.",
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: Calendar,
    title: "Timetable",
    description: "Smart scheduling system that optimises class allocation, room assignment, and teacher availability. Students access personalised daily schedules instantly.",
    gradient: "from-purple-500/20 to-violet-500/20",
  },
  {
    icon: Megaphone,
    title: "Announcements",
    description: "Multi-channel communication via SMS, email, and push notifications. Targeted messaging for specific year groups, classes, or the entire school community.",
    gradient: "from-yellow-500/20 to-amber-500/20",
  },
  {
    icon: FileCheck,
    title: "Certificates",
    description: "Digital certificate generation, management, and verification. Tamper-proof academic records with QR code verification for universities and employers.",
    gradient: "from-pink-500/20 to-rose-500/20",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const scrollWidth = track.scrollWidth - container.offsetWidth;
    
    // Only enable horizontal scroll on desktop
    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) return;

    gsap.set(track, { x: 0 });

    gsap.to(track, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${scrollWidth}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-primary overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Left content */}
      <div className="absolute left-0 top-0 h-full w-[40%] max-w-[500px] flex flex-col justify-center pl-8 md:pl-16 z-10 bg-gradient-to-r from-primary to-transparent">
        <p className="font-space-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">
          Features
        </p>
        <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-foreground font-bold mb-6 leading-tight">
          Key Features
        </h2>
        <p className="font-dm-sans text-foreground/60 text-lg leading-relaxed">
          Comprehensive digital infrastructure powering every aspect of school operations.
        </p>
        
        {/* Scroll indicator */}
        <div className="hidden lg:flex items-center gap-3 mt-8 text-foreground/40">
          <div className="w-12 h-[1px] bg-foreground/40" />
          <span className="text-sm font-dm-sans">Scroll to explore</span>
        </div>
      </div>

      {/* Right scrollable content */}
      <div 
        ref={containerRef} 
        className="ml-[40%] h-screen flex items-center overflow-hidden"
      >
        <div 
          ref={trackRef} 
          className="flex gap-8 px-8 md:px-16"
          style={{ 
            width: 'max-content',
          }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative shrink-0 w-[280px] md:w-[320px] lg:w-[360px]"
              >
                {/* Card */}
                <div className="glass-card rounded-3xl p-8 h-full transition-all duration-500 hover:-translate-y-2 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/5">
                  {/* Number */}
                  <span className="absolute top-6 right-6 font-playfair text-6xl font-bold text-foreground/[0.05] group-hover:text-accent/20 transition-colors duration-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  
                  {/* Icon */}
                  <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-8 h-8 text-accent" />
                    <div className="absolute inset-0 rounded-2xl bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-playfair text-2xl text-foreground font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="font-dm-sans text-foreground/60 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Learn more link */}
                  <div className="mt-6 flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-dm-sans">Learn more</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* End spacer */}
          <div className="shrink-0 w-24" />
        </div>
      </div>
    </section>
  );
}
