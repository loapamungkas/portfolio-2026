export default function SectionHead({ num, label }) {
  return (
    <div className="flex items-center gap-3.5 font-mono text-xs uppercase tracking-[0.15em] mb-12" style={{ color: 'var(--muted)' }}>
      <span
        className="px-2.5 py-1 rounded"
        style={{ border: '1px solid var(--line)', color: 'var(--fg)' }}
      >
        {num}
      </span>
      <span>{label}</span>
    </div>
  )
}
