import { useTheme } from "../hooks/useTheme";

export default function Navbar() {
  const { toggleTheme } = useTheme();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 lg:px-28 py-5"
      style={{
        backdropFilter: "blur(14px)",
        background: "color-mix(in oklab, var(--bg) 70%, transparent)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <a
        href="#top"
        className="flex items-center gap-2.5 font-display font-black text-2xl tracking-tight"
      >
        <span
          style={{ color: "var(--accent)", fontSize: "24px", lineHeight: 1 }}
        >
          ◤
        </span>
        <span>
          LOA<span style={{ color: "var(--accent)" }}>.</span>
        </span>
      </a>

      <nav className="hidden md:flex gap-7 font-mono text-xs uppercase tracking-widest">
        {["About", "Skills", "Work", "Contact"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
            {item}
          </a>
        ))}
      </nav>

      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="w-[38px] h-[38px] rounded-full grid place-items-center transition-all duration-300 hover:rotate-45"
        style={{
          border: "1px solid var(--line)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "var(--fg)";
          e.currentTarget.style.color = "var(--bg)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = "inherit";
        }}
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      </button>
    </header>
  );
}
