import SectionHead from "./SectionHead";

const socials = [
  { label: "GitHub", href: "https://github.com/loapamungkas" },
  { label: "Instagram", href: "https://instagram.com/loapamungkas_" },
  {
    label: "LinkedIn",
    href: "https://id.linkedin.com/in/loa-pamungkas-1b9416224",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-[140px] px-8 md:px-16 lg:px-28 text-center reveal"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <SectionHead num="04" label="Get in touch" />

      <h2
        className="font-display font-black leading-none tracking-tight my-6 mb-12"
        style={{
          fontSize: "clamp(60px, 11vw, 180px)",
          letterSpacing: "-0.04em",
        }}
      >
        Let's build
        <br />
        <span className="italic font-normal" style={{ color: "var(--accent)" }}>
          something
        </span>{" "}
        <span
          style={{
            WebkitTextStroke: "2px var(--fg)",
            color: "transparent",
          }}
        >
          loud.
        </span>
      </h2>

      <a
        href="mailto:loapamungkas04@gmail.com"
        className="contact-mail"
        style={{ fontSize: "clamp(20px, 3vw, 32px)" }}
      >
        Start a Project →
      </a>

      <div className="flex justify-center gap-8 flex-wrap mt-[60px] font-mono text-[13px] uppercase tracking-widest">
        {socials.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target={href !== "#" ? "_blank" : undefined}
            rel={href !== "#" ? "noopener noreferrer" : undefined}
            className="social-link"
          >
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
