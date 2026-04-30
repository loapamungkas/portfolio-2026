import SectionHead from "./SectionHead";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-[120px] px-8 md:px-16 lg:px-28 reveal"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <SectionHead num="01" label="About" />

      <div className="grid gap-20 items-start grid-cols-1 lg:grid-cols-2">
        {/* Photo */}
        <div className="relative md:block">
          <div
            className="relative overflow-hidden rounded-3xl"
            style={{
              height: "500px",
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

        {/* Text */}
        <div>
          <p
            className="font-display font-normal leading-[1.25] tracking-tight"
            style={{
              fontSize: "clamp(24px, 3vw, 38px)",
              letterSpacing: "-0.02em",
            }}
          >
            I'm a <em style={{ color: "var(--accent)" }}>web developer</em>{" "}
            &amp; <em style={{ color: "var(--accent)" }}>graphic designer</em>{" "}
            with a love for clean systems and loud type. I blend design
            creativity with technical craft to ship things that feel as good as
            they look.
          </p>

          <ul className="flex gap-10 my-10 flex-wrap">
            {[
              { val: "3+", label: "Years designing" },
              { val: "20+", label: "Projects shipped" },
              { val: "∞", label: "Cups of coffee" },
            ].map(({ val, label }) => (
              <li key={label} className="flex flex-col gap-1">
                <strong
                  className="font-display font-black leading-none"
                  style={{ fontSize: "48px", letterSpacing: "-0.03em" }}
                >
                  {val}
                </strong>
                <span
                  className="font-mono text-[11px] uppercase tracking-widest"
                  style={{ color: "var(--muted)" }}
                >
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="CV-LoaPamungkas.pdf"
            className="inline-flex px-5 py-3.5 rounded-full font-mono text-[13px] uppercase tracking-widest transition-all duration-200"
            style={{ border: "1px solid var(--fg)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--fg)";
              e.currentTarget.style.color = "var(--bg)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "inherit";
            }}
          >
            Download CV ↓
          </a>
        </div>
      </div>
    </section>
  );
}
