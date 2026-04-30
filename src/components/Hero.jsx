import { useEffect, useRef } from "react";

const MARQUEE_ITEMS = [
  "Branding",
  "★",
  "Web Design",
  "★",
  "Front-End",
  "★",
  "UI / UX",
  "★",
  "Posters",
  "★",
  "Logo",
  "★",
];

export default function Hero() {
  const linesRef = useRef([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      linesRef.current.forEach((el) => {
        if (el) el.classList.add("visible");
      });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const lines = [
    { text: "Web Developer", italic: false },
    { text: "& Graphic Designer.", italic: true },
  ];

  return (
    <section
      id="top"
      className="min-h-screen pt-[140px] pb-[60px] px-8 md:px-16 lg:px-28 flex flex-col justify-between relative"
    >
      {/* MAIN GRID */}
      <div className="grid items-center gap-16 flex-1 grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
        {/* LEFT SIDE (TEXT) */}
        <div className="flex flex-col gap-12 justify-center">
          {/* Live badge */}
          <div
            className="inline-flex items-center gap-2.5 self-start font-mono text-xs uppercase tracking-widest px-3.5 py-2 rounded-full"
            style={{ border: "1px solid var(--line)" }}
          >
            <span className="dot-live" />
            <span>Available for work · 2026</span>
          </div>

          {/* Hero title */}
          <h1
            className="font-display font-black leading-none tracking-tight"
            style={{
              fontSize: "clamp(44px, 8.5vw, 88px)",
              letterSpacing: "-0.035em",
            }}
          >
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <span
                  ref={(el) => (linesRef.current[i] = el)}
                  className={`hero-line-inner${
                    line.italic ? " font-normal italic" : ""
                  }`}
                  style={{
                    transitionDelay: `${i * 0.12}s`,
                    color: line.italic ? "var(--accent)" : undefined,
                  }}
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

          {/* Hero foot */}
          <div
            className="flex items-end justify-between gap-8 flex-wrap pt-6"
            style={{ borderTop: "1px solid var(--line)" }}
          >
            <p
              className="max-w-xl text-[17px]"
              style={{ color: "var(--muted)" }}
            >
              Hi, I'm{" "}
              <strong style={{ color: "var(--fg)", fontWeight: 600 }}>
                Loa Pamungkas
              </strong>{" "}
              - crafting aesthetic, functional &amp; bold digital experiences
              from Yogyakarta, Indonesia.
            </p>

            <a
              href="#work"
              className="inline-flex items-center gap-3 px-6 py-[18px] rounded-full font-mono text-xs uppercase tracking-widest transition-all duration-300 hover:-translate-y-1"
              style={{ background: "var(--fg)", color: "var(--bg)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--accent)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--fg)";
                e.currentTarget.style.color = "var(--bg)";
              }}
            >
              <span>See selected work</span>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* RIGHT SIDE (IMAGE LIKE ABOUT) */}
        <div className="relative hidden lg:block">
          <div
            className="relative overflow-hidden rounded-3xl"
            style={{
              height: "520px",
              background:
                "linear-gradient(135deg, var(--accent), var(--accent-2, #1a4cff))",
              boxShadow: "var(--shadow)",
            }}
          >
            <div
              className="absolute inset-0 grid place-items-center font-display font-black text-[120px] leading-none tracking-tight"
              style={{
                color: "rgba(255,255,255,0.9)",
                letterSpacing: "-0.05em",
              }}
            >
              LP
            </div>
          </div>

          <div
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-widest whitespace-nowrap"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            Yogyakarta · ID
          </div>
        </div>
      </div>

      {/* MARQUEE */}
      <div
        className="mt-[60px] overflow-hidden whitespace-nowrap py-[18px]"
        style={{
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
        aria-hidden="true"
      >
        <div
          className="marquee-track inline-flex gap-10 font-display italic font-semibold"
          style={{ fontSize: "clamp(20px, 3vw, 32px)" }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-block">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
