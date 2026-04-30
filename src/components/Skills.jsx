import SectionHead from "./SectionHead";

const skills = [
  {
    icon: "⌘",
    title: "Front-End Development",
    desc: "Bringing designs to life through clean, accessible & responsive interfaces.",
    tags: ["HTML", "CSS", "JavaScript", "Tailwind", "Bootstrap", "React"],
    featured: false,
  },
  {
    icon: "✦",
    title: "Graphic Design",
    desc: "Turning ideas into bold visual stories - from logos to full brand systems.",
    tags: ["Logo", "Poster", "Feed", "Banner", "UI Design"],
    featured: true,
  },
  {
    icon: "⚙︎",
    title: "Back-End Development",
    desc: "Architecting robust server-side logic for dynamic, scalable digital products.",
    tags: ["PHP", "MySQL", "Laravel"],
    featured: false,
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-[120px] px-8 md:px-16 lg:px-28 reveal"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <SectionHead num="02" label="What I do" />

      <div
        className="grid gap-6"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
      >
        {skills.map((skill) => (
          <article
            key={skill.title}
            className="skill-card"
            style={
              skill.featured
                ? { background: "var(--fg)", color: "var(--bg)" }
                : {}
            }
          >
            <header className="flex items-center gap-3.5">
              <span
                className="w-12 h-12 rounded-xl grid place-items-center text-[22px]"
                style={
                  skill.featured
                    ? { background: "var(--bg)", color: "var(--fg)" }
                    : { background: "var(--accent)", color: "#fff" }
                }
              >
                {skill.icon}
              </span>
              <h3
                className="font-display font-semibold tracking-tight"
                style={{ fontSize: "24px", letterSpacing: "-0.02em" }}
              >
                {skill.title}
              </h3>
            </header>

            <p
              className="text-[15px] flex-1"
              style={{
                color: skill.featured ? "var(--bg)" : "var(--muted)",
              }}
            >
              {skill.desc}
            </p>

            <ul className="flex flex-wrap gap-2">
              {skill.tags.map((tag) => (
                <li
                  key={tag}
                  className="px-3 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.08em]"
                  style={{
                    border: `1px solid ${skill.featured ? "var(--bg)" : "var(--line)"}`,
                  }}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
