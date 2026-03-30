"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import MagneticButton from "@/components/ui/MagneticButton";
import { ChevronDown } from "lucide-react";

const trustBadges = [
  { icon: "🏆", text: "Top Ranked 2024" },
  { icon: "👨‍🎓", text: "2,400+ Alumni" },
  { icon: "🌍", text: "48 Nationalities" },
  { icon: "📚", text: "Cambridge Curriculum" },
];

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=500&fit=crop",
    alt: "Students collaborating in modern classroom",
    rotate: -3,
    top: "5%",
  },
  {
    src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=500&fit=crop",
    alt: "UK Elite International School campus building",
    rotate: 2,
    top: "15%",
  },
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=500&fit=crop",
    alt: "Graduation ceremony celebration",
    rotate: -1,
    top: "10%",
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);

  const words = "Where Future Leaders Are Shaped".split(" ");

  // Particles
  const drawParticles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity})`;
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity * 0.15})`;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const cleanup = drawParticles();

    // Page load timeline
    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
    );

    wordRefs.current.forEach((word, i) => {
      if (word) {
        tl.fromTo(
          word,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          `-=${0.4 - i * 0.02}`
        );
      }
    });

    tl.fromTo(
      subtextRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=0.2"
    );

    tl.fromTo(
      ctaRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" },
      "-=0.2"
    );

    if (imagesRef.current) {
      const imgs = imagesRef.current.children;
      tl.fromTo(
        imgs,
        { opacity: 0, x: 100 },
        { opacity: 1, x: 0, stagger: 0.15, duration: 0.7, ease: "power3.out" },
        "-=0.4"
      );
    }

    tl.fromTo(
      badgeRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
      "-=0.3"
    );

    tl.fromTo(
      chevronRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      "-=0.2"
    );

    // Parallax on hero
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xFactor = (clientX / window.innerWidth - 0.5) * 2;
      const yFactor = (clientY / window.innerHeight - 0.5) * 2;

      gsap.to(canvasRef.current, {
        x: xFactor * 20,
        y: yFactor * 20,
        duration: 1,
        ease: "power2.out",
      });

      if (imagesRef.current) {
        gsap.to(imagesRef.current, {
          x: xFactor * -10,
          y: yFactor * -10,
          duration: 1,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (cleanup) cleanup();
    };
  }, [drawParticles]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-primary"
    >
      {/* Particles canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='none' stroke='%23C9A84C' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12 grid lg:grid-cols-5 gap-12 items-center w-full">
        {/* Left (3/5) */}
        <div className="lg:col-span-3">
          {/* Eyebrow */}
          <p
            ref={eyebrowRef}
            className="font-space-mono text-accent text-xs md:text-sm tracking-widest uppercase mb-6"
            style={{ opacity: 0 }}
          >
            🇬🇧 UK Accredited · International Excellence
          </p>

          {/* H1 */}
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-7xl text-foreground font-bold leading-[1.1] mb-6">
            {words.map((word, i) => (
              <span
                key={i}
                ref={(el) => { wordRefs.current[i] = el; }}
                className="inline-block mr-[0.3em]"
                style={{ opacity: 0 }}
              >
                {word}
              </span>
            ))}
          </h1>

          {/* Subtext */}
          <p
            ref={subtextRef}
            className="font-dm-sans text-foreground/60 text-base md:text-lg max-w-xl leading-relaxed mb-8"
            style={{ opacity: 0 }}
          >
            Nurturing academic brilliance, character, and global citizenship across every stage of learning.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap gap-4 mb-10" style={{ opacity: 0 }}>
            <MagneticButton className="bg-accent hover:bg-accent-light text-primary font-dm-sans font-semibold px-8 py-3.5 rounded-full text-sm transition-all duration-300 shadow-lg shadow-accent/25">
              Explore Admissions
            </MagneticButton>
            <MagneticButton className="border-2 border-accent/40 hover:border-accent text-accent hover:text-accent-light font-dm-sans font-semibold px-8 py-3.5 rounded-full text-sm transition-all duration-300">
              Virtual Tour
            </MagneticButton>
          </div>

          {/* Trust badges */}
          <div ref={badgeRef} className="flex flex-wrap gap-4" style={{ opacity: 0 }}>
            {trustBadges.map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-2 glass-card px-4 py-2 rounded-full"
              >
                <span className="text-base">{badge.icon}</span>
                <span className="font-dm-sans text-foreground/70 text-xs">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right (2/5) — Image collage */}
        <div
          ref={imagesRef}
          className="lg:col-span-2 relative hidden lg:flex justify-center items-center h-[500px]"
        >
          {heroImages.map((img, i) => (
            <div
              key={i}
              className="absolute w-52 h-64 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-accent/20 group"
              style={{
                transform: `rotate(${img.rotate}deg)`,
                top: img.top,
                right: `${i * 60 + 10}px`,
                zIndex: heroImages.length - i,
              }}
            >
              <div className="absolute inset-0 border-2 border-accent/20 rounded-2xl z-10 group-hover:border-accent/50 transition-colors duration-500" />
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="208px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={chevronRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{ opacity: 0 }}
      >
        <span className="text-foreground/30 text-xs font-dm-sans tracking-widest">SCROLL</span>
        <ChevronDown className="text-accent w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}
