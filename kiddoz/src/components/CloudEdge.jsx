// Alt sayfa hero'sunun altındaki farklı boyutlu bulut kenarı
const bumps = [[0,45],[75,38],[135,50],[215,42],[300,35],[375,45],[440,52],[520,40],[600,48],[680,38],[765,54],[840,45],[910,36],[985,50],[1060,40],[1140,48],[1200,40]];
export default function CloudEdge({ color = "#FFF6EC" }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 112" preserveAspectRatio="xMidYMin slice" className="-mt-px block h-[70px] w-full md:h-[112px]" fill={color}>
      <rect width="1200" height="60" />
      {bumps.map(([x, r]) => <circle key={x} cx={x} cy="58" r={r} />)}
    </svg>
  );
}