const B = { orange: '#FF8A00', plum: '#2B0B5E', amber: '#FFBE5C' };

export default function Logo({ size = 36, onPlum = false, withText = false }) {
  const wm1 = onPlum ? '#fff' : B.plum;
  const wm2 = onPlum ? B.amber : B.orange;

  const logoSvg = (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
      {/* speed lines */}
      <line x1="6"  y1="42" x2="32" y2="42" stroke={B.orange} strokeWidth="6" strokeLinecap="round" />
      <line x1="14" y1="52" x2="32" y2="52" stroke={B.orange} strokeWidth="6" strokeLinecap="round" />
      <line x1="22" y1="62" x2="32" y2="62" stroke={B.orange} strokeWidth="6" strokeLinecap="round" />
      {/* disc */}
      <circle cx="62" cy="50" r="32" fill={B.orange} />
      {/* K stem */}
      <rect x="49" y="29" width="7" height="42" fill="#fff" />
      {/* K arms */}
      <line x1="56" y1="50" x2="78" y2="31" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <line x1="56" y1="50" x2="78" y2="69" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );

  if (!withText) return logoSvg;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
      {logoSvg}
      <span style={{
        fontFamily: "'Sora', sans-serif",
        fontWeight: 800,
        fontSize: size * 0.62,
        letterSpacing: '-0.04em',
        lineHeight: 1,
        userSelect: 'none',
      }}>
        <span style={{ color: wm1 }}>Koda</span><span style={{ color: wm2 }}>Mart</span>
      </span>
    </div>
  );
}
