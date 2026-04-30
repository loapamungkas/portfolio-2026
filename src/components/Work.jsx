import SectionHead from "./SectionHead";

const works = [
  {
    year: "2024",
    title: "Footsync",
    desc: "Front-end · React, Tailwind",
    href: "https://footsync-app.vercel.app/",
    gradient: "linear-gradient(135deg,#ff4d1f,#ffb347)",
  },
  {
    year: "2024",
    title: "Aromatherapy",
    desc: "Front-end · Branding",
    href: "#",
    gradient: "linear-gradient(135deg,#1a4cff,#7ee8fa)",
  },
  {
    year: "2023",
    title: "Brand System",
    desc: "Logo · Identity",
    href: "#",
    gradient: "linear-gradient(135deg,#0e0e0e,#6b6b6b)",
  },
  {
    year: "2023",
    title: "Poster Series",
    desc: "Print · Editorial",
    href: "#",
    gradient: "linear-gradient(135deg,#22c55e,#facc15)",
  },
];

export default function Work() {
  return (
    <section
      id="work"
      className="py-[120px] px-8 md:px-16 lg:px-28 reveal"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <SectionHead num="03" label="Selected work" />

      <div style={{ borderTop: "1px solid var(--line)" }}>
        {works.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target={item.href !== "#" ? "_blank" : undefined}
            rel={item.href !== "#" ? "noopener noreferrer" : undefined}
            className="work-item"
          >
            <div className="flex items-baseline gap-6 flex-wrap">
              <span
                className="font-mono text-xs min-w-[50px]"
                style={{ color: "var(--muted)" }}
              >
                {item.year}
              </span>
              <h3
                className="work-title font-display font-semibold leading-none tracking-tight transition-all duration-300"
                style={{
                  fontSize: "clamp(36px, 6vw, 72px)",
                  letterSpacing: "-0.03em",
                }}
              >
                {item.title}
              </h3>
              <p
                className="font-mono text-xs uppercase tracking-[0.1em]"
                style={{ color: "var(--muted)" }}
              >
                {item.desc}
              </p>
            </div>

            <div className="work-arrow">↗</div>

            {/* Hover preview */}
            <div className="work-preview" style={{ borderRadius: "12px" }}>
              <div
                className="w-full h-full"
                style={{ background: item.gradient }}
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
