import { stats } from "../data/homeData.js";

export default function StatsRow() {
  return (
    <div className="grid grid-cols-2 gap-8 text-left md:grid-cols-4">
      {stats.map(([i, n, l]) => (
        <div key={l} className="group flex items-center gap-4">
          <span className="text-5xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">{i}</span>
          <div>
            <div className="text-[34px] font-extrabold leading-none">{n}</div>
            <div className="mt-1 font-bold text-ink/80">{l}</div>
          </div>
        </div>
      ))}
    </div>
  );
}