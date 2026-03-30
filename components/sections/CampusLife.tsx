"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";

const campusImages = [
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=600&fit=crop",
    alt: "Students engaged in collaborative learning",
    caption: "Collaborative Learning Spaces",
  },
  {
    src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&h=600&fit=crop",
    alt: "State-of-the-art campus facilities",
    caption: "World-Class Campus",
  },
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=600&fit=crop",
    alt: "Graduation ceremony at UK Elite International",
    caption: "Graduation Day",
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop",
    alt: "Sports and athletics programme",
    caption: "Sports Excellence",
  },
  {
    src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=600&fit=crop",
    alt: "School library and research centre",
    caption: "Knowledge Centre",
  },
  {
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&h=600&fit=crop",
    alt: "Interactive classroom session",
    caption: "Interactive Classrooms",
  },
];

export default function CampusLife() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 bg-surface/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-space-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">
            Campus
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-foreground font-bold">
            Life at UK Elite
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden rounded-2xl">
            <div className="flex">
              {campusImages.map((img, i) => (
                <div
                  key={i}
                  className="flex-[0_0_100%] md:flex-[0_0_85%] min-w-0 relative px-2"
                >
                  <div className="relative h-[300px] md:h-[450px] lg:h-[500px] rounded-2xl overflow-hidden group">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 85vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />

                    {/* Caption overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <div className="glass rounded-xl px-6 py-3">
                        <span className="font-playfair text-foreground text-lg font-semibold">
                          {img.caption}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={scrollPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 border-accent/30 bg-primary/80 backdrop-blur flex items-center justify-center text-accent hover:bg-accent hover:text-primary transition-all duration-300 z-10"
            aria-label="Previous slide"
            data-hover
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 border-accent/30 bg-primary/80 backdrop-blur flex items-center justify-center text-accent hover:bg-accent hover:text-primary transition-all duration-300 z-10"
            aria-label="Next slide"
            data-hover
          >
            <ChevronRight size={20} />
          </button>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {campusImages.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  selectedIndex === i
                    ? "w-8 bg-accent"
                    : "w-2 bg-foreground/20"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
