import { useState } from "react";
import PageHero from "../components/PageHero.jsx";
import Img from "../components/Img.jsx";
import CtaSection from "../components/CtaSection.jsx";

const border = { pink: "border-pink", sun: "border-sun", teal: "border-teal", leaf: "border-leaf" };

const tabs = [
  ["all", "Tüm Anlar", "🎈"],
  ["fruit", "Meyve Etkinliği", "🍎"],
  ["nature", "Doğa Keşfi", "🌿"],
  ["art", "Sanat Atölyesi", "🎨"],
  ["music", "Müzik Saati", "🎵"],
];
const label = { fruit: "Meyve Etkinliği", nature: "Doğa Keşfi", art: "Sanat Atölyesi", music: "Müzik Saati" };

// [kategori, başlık, renk]
const items = [
  ["fruit", "Meyve Tadım Günü", "pink"],
  ["nature", "Bahçede Hazine Avı", "leaf"],
  ["art", "Parmak Boyası Eğlencesi", "sun"],
  ["music", "Ritim ve Çıngıraklar", "teal"],
  ["fruit", "Birlikte Meyve Salatası", "sun"],
  ["nature", "Kelebek Gözlemi", "teal"],
  ["art", "Oyun Hamuruyla Yaratıcılık", "pink"],
  ["music", "Şarkı Çemberi", "leaf"],
  ["fruit", "Minik Şefler", "leaf"],
  ["nature", "Yaprak Toplama Yürüyüşü", "pink"],
  ["art", "Gökkuşağı Kolaj Günü", "teal"],
  ["music", "Dans Et ve Dur", "sun"],
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const shown = items
    .map((it, i) => ({ cat: it[0], title: it[1], color: it[2], i }))
    .filter((it) => filter === "all" || it.cat === filter);

  return (
    <>
      <style>{`
        @keyframes kd-pop { from { opacity: 0; transform: translateY(14px) scale(.97); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .kd-pop { animation: none !important; } }
      `}</style>

      <PageHero crumb="Galeri" title="Sevdiğimiz Anlar" />

      <section className="container-page pb-24 pt-8">
        {/* Filtre sekmeleri */}
        <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Galeriyi etkinliğe göre filtrele">
          {tabs.map(([key, name, emoji]) => {
            const on = filter === key;
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                aria-pressed={on}
                className={`rounded-pill border-2 px-5 py-3 text-[16px] font-extrabold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(247,63,126,.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  on ? "border-pink bg-pink text-white shadow-[0_8px_18px_rgba(247,63,126,.30)]" : "border-ink/10 bg-white text-ink hover:border-pink/50"
                }`}
              >
                <span className="mr-1.5">{emoji}</span>{name}
              </button>
            );
          })}
        </div>

        {/* Kart ızgarası */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((it, n) => (
            <figure
              key={`${filter}-${it.title}`}
              className={`kd-pop group overflow-hidden rounded-card bg-white p-3 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(26,21,48,.12)] ${n % 2 ? "border-2 border-dashed" : "border-[3px]"} ${border[it.color]}`}
              style={{ animation: "kd-pop .45s ease both", animationDelay: `${n * 45}ms` }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <Img
                  src={`/images/gallery/g${it.i + 1}.jpg`}
                  alt={it.title}
                  w={600}
                  h={450}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute left-3 top-3 rounded-pill bg-white/95 px-3 py-1 text-sm font-extrabold text-pink shadow">
                  {label[it.cat]}
                </span>
              </div>
              <figcaption className="px-2 pb-2 pt-4 text-xl font-extrabold">{it.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}