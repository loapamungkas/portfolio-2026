import SectionHead from "./SectionHead";

const works = [
  {
    year: "2024",
    title: "Footsync",
    desc: "Front-end · React, Tailwind",
    href: "https://footsync-app.vercel.app/",
    image: "/images/footsync.png",
    tags: ["React", "Tailwind"],
    size: "large",
    backDesc:
      "A modern football-themed front-end app built with React and Tailwind. Features responsive layouts and smooth animations.",
  },
  {
    year: "2024",
    title: "Aromatherapy",
    desc: "Front-end · Branding",
    href: "https://footsync-app.vercel.app/",
    image: "/images/footsync.png",
    tags: ["HTML", "CSS", "Branding"],
    size: "small",
    backDesc:
      "Brand identity and front-end development for an aromatherapy product line with a clean organic aesthetic.",
  },
  {
    year: "2023",
    title: "Brand System",
    desc: "Logo · Identity",
    href: "https://footsync-app.vercel.app/",
    image: "/images/footsync.png",
    tags: ["Logo", "Identity"],
    size: "small",
    backDesc:
      "Full brand system design including logo, typography, and color guidelines.",
  },
  {
    year: "2023",
    title: "Poster Series",
    desc: "Print · Editorial",
    href: "https://footsync-app.vercel.app/",
    image: "/images/footsync.png",
    tags: ["Print", "Editorial"],
    size: "large",
    backDesc:
      "A bold editorial poster series exploring typographic composition and contrast.",
  },
];

function Card({ item }) {
  const isLarge = item.size === "large";

  return (
    <div className={`card ${isLarge ? "card--large" : ""}`}>
      {/* IMAGE */}
      <div className="card__bg">
        <img src={item.image} alt={item.title} />
      </div>

      {/* DARK OVERLAY */}
      <div className="card__overlay" />

      {/* CONTENT */}
      <div className="card__content">
        <div className="card__inner">
          <div className="card__top">
            <span>{item.year}</span>
          </div>

          <h3 className="card__title">{item.title}</h3>
          <p className="card__desc">{item.desc}</p>

          {/* HOVER CONTENT */}
          <div className="card__hover">
            <p className="card__back-desc">{item.backDesc}</p>

            <ul className="card__tags">
              {item.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            {item.href !== "#" ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card__cta"
              >
                View Project ↗
              </a>
            ) : (
              <span className="card__cta disabled">Coming Soon</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section
      id="work"
      className="py-[120px] px-8 md:px-16 lg:px-28 reveal"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <SectionHead num="03" label="Selected work" />

      <div className="work-bento">
        {works.map((item) => (
          <Card key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
