export default function Footer() {
  return (
    <footer
      className="flex justify-between gap-6 flex-wrap px-8 md:px-16 lg:px-28 py-8 font-mono text-[11px] uppercase tracking-widest"
      style={{ borderTop: "1px solid var(--line)", color: "var(--muted)" }}
    >
      <span>Copyright © 2026 Loa Pamungkas. All rights reserved.</span>
      <span>Handcrafted in Yogyakarta</span>
    </footer>
  );
}
