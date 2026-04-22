interface MarqueeProps {
  items:     string[];
  reverse?:  boolean;
  dark?:     boolean; 
}

export default function Marquee({ items, reverse = false, dark = true }: MarqueeProps) {
  const doubled = [...items, ...items];

  const bg       = dark ? 'var(--ink)'      : 'var(--cream-dk)';
  const text     = dark ? 'rgba(245,242,236,0.55)' : 'var(--ink-soft)';
  const sep      = dark ? 'rgba(245,242,236,0.2)'  : 'var(--border)';
  const borderC  = dark ? 'var(--ink)'      : 'var(--border)';

  return (
    <div style={{ background: bg, borderTop: `2px solid ${borderC}`, borderBottom: `2px solid ${borderC}` }}
      className="py-[14px] overflow-hidden">
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {doubled.map((item, i) => (
          <span key={i} className="px-8 flex items-center gap-8 whitespace-nowrap"
            style={{ fontFamily:'Cabinet Grotesk,sans-serif', fontSize:'11px', fontWeight:900,
              letterSpacing:'0.12em', textTransform:'uppercase', color: text }}>
            {item}
            <span style={{ color: sep, fontSize:'8px' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}