export default function Marquee() {
  const items = [
    "Cambridge Curriculum",
    "Ofsted Aligned",
    "Digital Learning",
    "Sports Excellence",
    "Arts & Culture",
    "STEM Focus",
    "Global Partnerships",
    "100% University Placement",
  ];

  const content = items.map((item) => `✦ ${item}`).join("   ");

  return (
    <section className="relative bg-surface border-y border-accent/10 py-4 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        <span className="font-space-mono text-accent text-sm tracking-widest mx-4 shrink-0">
          {content}
        </span>
        <span className="font-space-mono text-accent text-sm tracking-widest mx-4 shrink-0">
          {content}
        </span>
        <span className="font-space-mono text-accent text-sm tracking-widest mx-4 shrink-0">
          {content}
        </span>
        <span className="font-space-mono text-accent text-sm tracking-widest mx-4 shrink-0">
          {content}
        </span>
      </div>
    </section>
  );
}
