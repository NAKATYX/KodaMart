const B = { ink: '#1A1A1A', plum: '#2B0B5E', orange: '#FF8A00', cream: '#FFF5E6' };

const SHAPES = {
  phone: (
    <g>
      <rect x="30" y="16" width="40" height="68" rx="7" fill={B.ink} />
      <rect x="34" y="22" width="32" height="54" rx="4" fill={B.plum} />
      <rect x="42" y="19" width="16" height="3" rx="1.5" fill="#3a3a4a" />
    </g>
  ),
  laptop: (
    <g>
      <rect x="10" y="28" width="80" height="52" rx="3" fill={B.ink} />
      <rect x="14" y="32" width="72" height="42" rx="2" fill={B.plum} />
      <rect x="5"  y="80" width="90" height="6"  rx="2" fill={B.ink} />
      <rect x="38" y="80" width="24" height="4"  rx="1" fill="#333" />
    </g>
  ),
  tablet: (
    <g>
      <rect x="22" y="12" width="56" height="76" rx="6" fill={B.ink} />
      <rect x="26" y="18" width="48" height="64" rx="3" fill={B.plum} />
      <circle cx="50" cy="88" r="3" fill="#333" />
    </g>
  ),
  headphones: (
    <g>
      <path d="M18 54 a32 32 0 0 1 64 0" fill="none" stroke={B.ink} strokeWidth="7" strokeLinecap="round" />
      <rect x="12" y="48" width="16" height="28" rx="4" fill={B.ink} />
      <rect x="72" y="48" width="16" height="28" rx="4" fill={B.ink} />
      <rect x="15" y="52" width="10" height="20" rx="3" fill={B.plum} />
      <rect x="75" y="52" width="10" height="20" rx="3" fill={B.plum} />
    </g>
  ),
  earbuds: (
    <g>
      <ellipse cx="35" cy="44" rx="14" ry="16" fill={B.ink} />
      <ellipse cx="65" cy="44" rx="14" ry="16" fill={B.ink} />
      <circle  cx="35" cy="42" r="6" fill={B.plum} />
      <circle  cx="65" cy="42" r="6" fill={B.plum} />
      <rect x="31" y="60" width="8" height="22" rx="4" fill={B.ink} />
      <rect x="61" y="60" width="8" height="22" rx="4" fill={B.ink} />
      <rect x="24" y="79" width="52" height="6" rx="3" fill={B.ink} />
    </g>
  ),
  watch: (
    <g>
      <rect x="38" y="8"  width="24" height="10" rx="3" fill={B.ink} />
      <rect x="38" y="82" width="24" height="10" rx="3" fill={B.ink} />
      <rect x="30" y="18" width="40" height="64" rx="10" fill={B.ink} />
      <rect x="34" y="28" width="32" height="46" rx="5"  fill={B.plum} />
      <circle cx="50" cy="51" r="8" fill="none" stroke={B.orange} strokeWidth="2" />
      <line x1="50" y1="51" x2="50" y2="43" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <line x1="50" y1="51" x2="55" y2="54" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  speaker: (
    <g>
      <rect x="28" y="20" width="44" height="60" rx="8" fill={B.ink} />
      <circle cx="50" cy="38" r="8"  fill={B.plum} />
      <circle cx="50" cy="56" r="13" fill={B.plum} />
      <circle cx="50" cy="56" r="6"  fill={B.ink} />
      <rect x="36" y="70" width="28" height="4" rx="2" fill="#333" />
    </g>
  ),
  tv: (
    <g>
      <rect x="8"  y="22" width="84" height="52" rx="4" fill={B.ink} />
      <rect x="12" y="26" width="76" height="44" rx="2" fill={B.plum} />
      <rect x="44" y="74" width="12" height="10" fill={B.ink} />
      <rect x="30" y="83" width="40" height="4"  rx="2" fill={B.ink} />
      <line x1="20" y1="34" x2="40" y2="34" stroke="#ffffff22" strokeWidth="2" />
    </g>
  ),
  gaming: (
    <g>
      <rect x="20" y="32" width="60" height="38" rx="16" fill={B.ink} />
      <circle cx="68" cy="44" r="5" fill={B.orange} />
      <circle cx="76" cy="52" r="5" fill="#4444dd" />
      <circle cx="60" cy="52" r="5" fill="#44aa44" />
      <circle cx="68" cy="60" r="5" fill="#dd4444" />
      <rect x="36" y="42" width="14" height="4"  rx="2" fill="#444" />
      <rect x="41" y="37" width="4"  height="14" rx="2" fill="#444" />
    </g>
  ),
  vacuum: (
    <g>
      <rect x="44" y="10" width="14" height="50" rx="7" fill={B.ink} />
      <ellipse cx="51" cy="75" rx="26" ry="12" fill={B.ink} />
      <ellipse cx="51" cy="75" rx="20" ry="7"  fill={B.plum} />
      <circle  cx="51" cy="28" r="10"           fill={B.orange} />
    </g>
  ),
  fan: (
    <g>
      <circle cx="50" cy="46" r="30" fill={B.ink} />
      <circle cx="50" cy="46" r="22" fill={B.plum} />
      <circle cx="50" cy="46" r="8"  fill={B.orange} />
      <rect x="47" y="76" width="6" height="16" fill={B.ink} />
      <rect x="36" y="90" width="28" height="4" rx="2" fill={B.ink} />
    </g>
  ),
  bulb: (
    <g>
      <ellipse cx="50" cy="36" rx="22" ry="26" fill={B.orange} opacity=".9" />
      <rect x="40" y="60" width="20" height="6" rx="2" fill={B.ink} />
      <rect x="40" y="66" width="20" height="6" rx="2" fill="#555" />
      <rect x="42" y="72" width="16" height="8" rx="2" fill={B.ink} />
    </g>
  ),
  blender: (
    <g>
      <rect x="36" y="14" width="28" height="20" rx="3" fill={B.ink} />
      <polygon points="34,34 66,34 62,70 38,70" fill={B.plum} />
      <rect x="38" y="70" width="24" height="12" rx="3" fill={B.ink} />
      <line x1="50" y1="14" x2="50" y2="10" stroke={B.orange} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  coffee: (
    <g>
      <rect x="34" y="16" width="36" height="56" rx="6" fill={B.ink} />
      <rect x="38" y="20" width="28" height="36" rx="4" fill={B.plum} />
      <circle cx="52" cy="76" r="6" fill={B.orange} />
      <path d="M70 36 Q80 36 80 46" fill="none" stroke={B.ink} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  airfryer: (
    <g>
      <ellipse cx="50" cy="60" rx="30" ry="28" fill={B.ink} />
      <ellipse cx="50" cy="50" rx="22" ry="20" fill={B.plum} />
      <ellipse cx="50" cy="48" rx="14" ry="12" fill={B.orange} opacity=".8" />
      <rect x="44" y="82" width="12" height="8" rx="2" fill={B.ink} />
    </g>
  ),
};

export default function ProductPhoto({ kind, size = '100%' }) {
  const shape = SHAPES[kind] || SHAPES.phone;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ display: 'block' }}>
      {shape}
    </svg>
  );
}
