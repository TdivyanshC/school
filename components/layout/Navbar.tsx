"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import MagneticButton from "@/components/ui/MagneticButton";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Admissions", href: "#admissions" },
  { label: "Portals", href: "#portals" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);

    // Animate navbar in
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.2 }
    );

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        overlayRef.current,
        { clipPath: "circle(0% at calc(100% - 40px) 40px)" },
        {
          clipPath: "circle(150% at calc(100% - 40px) 40px)",
          duration: 0.8,
          ease: "power3.inOut",
        }
      );
      linkRefs.current.forEach((link, i) => {
        if (link) {
          gsap.fromTo(
            link,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, delay: 0.3 + i * 0.08, duration: 0.5, ease: "power3.out" }
          );
        }
      });
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled
            ? "glass py-3 shadow-lg shadow-black/20"
            : "bg-transparent py-5"
        }`}
        style={{ opacity: 0 }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group" data-hover>
            <div className="w-10 h-10 relative">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path
                  d="M24 2L4 14v20l20 12 20-12V14L24 2z"
                  stroke="#C9A84C"
                  strokeWidth="2"
                  fill="rgba(201,168,76,0.1)"
                />
                <path
                  d="M24 8l-14 8v16l14 8 14-8V16L24 8z"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path d="M24 16v16M16 20l8 4 8-4M16 28l8 4 8-4" stroke="#C9A84C" strokeWidth="1.5" />
                <circle cx="24" cy="14" r="2" fill="#C9A84C" />
              </svg>
            </div>
            <div>
              <span className="font-playfair text-xl text-foreground font-bold tracking-tight">
                UK Elite
              </span>
              <span className="font-playfair text-sm text-accent block -mt-1 tracking-wider">
                International
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-foreground/70 hover:text-accent transition-colors duration-300 text-sm font-dm-sans tracking-wide"
                data-hover
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Apply Now */}
          <div className="hidden lg:block">
            <MagneticButton className="bg-accent hover:bg-accent-light text-primary font-dm-sans font-semibold px-7 py-2.5 rounded-full text-sm transition-colors duration-300 shadow-lg shadow-accent/20">
              Apply Now
            </MagneticButton>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 z-[110] relative"
            onClick={() => setMenuOpen(!menuOpen)}
            data-hover
            aria-label="Toggle menu"
          >
            <span
              className={`w-7 h-[2px] bg-foreground transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[5px]" : ""
              }`}
            />
            <span
              className={`w-7 h-[2px] bg-foreground transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-7 h-[2px] bg-foreground transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        ref={overlayRef}
        className={`fixed inset-0 z-[105] bg-primary flex flex-col items-center justify-center gap-6 ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
      >
        {navLinks.map((link, i) => (
          <a
            key={link.label}
            ref={(el) => { linkRefs.current[i] = el; }}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-playfair text-4xl text-foreground hover:text-accent transition-colors duration-300"
            style={{ opacity: 0 }}
          >
            {link.label}
          </a>
        ))}
        <MagneticButton
          className="bg-accent text-primary font-dm-sans font-semibold px-10 py-3 rounded-full text-lg mt-6"
          onClick={() => setMenuOpen(false)}
        >
          Apply Now
        </MagneticButton>
      </div>
    </>
  );
}
