"use client";

import { Mail, Phone, MapPin } from "lucide-react";

const quickLinks = ["Home", "About Us", "Academics", "Admissions", "Campus Life", "Contact"];
const portalLinks = [
  { label: "Student Portal", href: "#" },
  { label: "Parent Portal", href: "#" },
  { label: "Teacher Portal", href: "#" },
  { label: "Admin Portal", href: "#" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-primary border-t border-accent/20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 — Logo */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M24 2L4 14v20l20 12 20-12V14L24 2z" stroke="#C9A84C" strokeWidth="2" fill="rgba(201,168,76,0.1)" />
                  <path d="M24 8l-14 8v16l14 8 14-8V16L24 8z" stroke="#C9A84C" strokeWidth="1.5" fill="none" />
                  <path d="M24 16v16M16 20l8 4 8-4M16 28l8 4 8-4" stroke="#C9A84C" strokeWidth="1.5" />
                  <circle cx="24" cy="14" r="2" fill="#C9A84C" />
                </svg>
              </div>
              <span className="font-playfair text-xl text-foreground font-bold">UK Elite International</span>
            </div>
            <p className="text-foreground/50 text-sm font-dm-sans leading-relaxed mb-6">
              Nurturing future leaders through academic excellence, character development, and global citizenship since 1999.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ svg, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-muted/30 flex items-center justify-center text-foreground/50 hover:text-accent hover:border-accent/50 transition-all duration-300"
                  data-hover
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4 className="font-playfair text-foreground font-semibold mb-5 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-foreground/50 hover:text-accent text-sm font-dm-sans transition-colors duration-300"
                    data-hover
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Portals */}
          <div>
            <h4 className="font-playfair text-foreground font-semibold mb-5 text-lg">Portals</h4>
            <ul className="space-y-3">
              {portalLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-foreground/50 hover:text-accent text-sm font-dm-sans transition-colors duration-300"
                    data-hover
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="font-playfair text-foreground font-semibold mb-5 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
                <span className="text-foreground/50 text-sm font-dm-sans">
                  123 Kensington Road, London, W8 6SA, United Kingdom
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent shrink-0" />
                <span className="text-foreground/50 text-sm font-dm-sans">+44 20 7946 0958</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent shrink-0" />
                <span className="text-foreground/50 text-sm font-dm-sans">admissions@ukelite.ac.uk</span>
              </li>
            </ul>
            <a
              href="#admissions"
              className="inline-block mt-6 text-sm font-dm-sans font-semibold text-accent border border-accent/40 rounded-full px-5 py-2 hover:bg-accent hover:text-primary transition-all duration-300"
              data-hover
            >
              Book a Tour →
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/30 text-xs font-dm-sans">
            © 2025 UK Elite International School. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "NDA"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-foreground/30 hover:text-accent text-xs font-dm-sans transition-colors duration-300"
                data-hover
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
