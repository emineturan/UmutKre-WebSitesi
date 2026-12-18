const base = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

export const Sun = ({ className = "" }) => (
  <svg viewBox="0 0 80 80" className={className} {...base}>
    <circle cx="40" cy="40" r="15" stroke="#FFC83D" strokeWidth="3" />
    <path d="M33 41q7 7 14 0M35 35v2M45 35v2" stroke="#FFC83D" strokeWidth="2.5" />
    {[...Array(8)].map((_, i) => (
      <line key={i} x1="40" y1="12" x2="40" y2="22" stroke="#FFC83D" strokeWidth="3" transform={`rotate(${i * 45} 40 40)`} />
    ))}
  </svg>
);

export const Asterisk = ({ className = "" }) => (
  <svg viewBox="0 0 80 80" className={className}>
    {[...Array(8)].map((_, i) => (
      <ellipse key={i} cx="40" cy="22" rx="7" ry="17" fill="#0E6B3B" transform={`rotate(${i * 45} 40 40)`} />
    ))}
  </svg>
);

export const Planet = ({ className = "" }) => (
  <svg viewBox="0 0 90 90" className={className} {...base} stroke="#1FB5D1" strokeWidth="3.5">
    <circle cx="45" cy="45" r="19" />
    <path d="M36 38q8 3 12 12M40 32q10 2 16 12" strokeWidth="2.5" />
    <ellipse cx="45" cy="45" rx="38" ry="11" transform="rotate(-28 45 45)" />
  </svg>
);

const star = Array.from({ length: 16 }, (_, i) => {
  const r = i % 2 ? 20 : 37, a = (i * Math.PI) / 8;
  return `${40 + r * Math.cos(a)},${40 + r * Math.sin(a)}`;
}).join(" ");
export const Splat = ({ className = "" }) => (
  <svg viewBox="0 0 80 80" className={className}>
    <polygon points={star} fill="#E9A8F2" stroke="#E9A8F2" strokeWidth="5" strokeLinejoin="round" />
  </svg>
);

export const Spiral = ({ className = "" }) => (
  <svg viewBox="0 0 140 90" className={className} {...base} stroke="#FFC83D" strokeWidth="4">
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={i} cx={22 + i * 24} cy={68 - i * 11} rx="11" ry="16" transform={`rotate(-22 ${22 + i * 24} ${68 - i * 11})`} />
    ))}
  </svg>
);