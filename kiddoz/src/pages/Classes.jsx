import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import Eyebrow from "../components/Eyebrow.jsx";
import Button from "../components/Button.jsx";
import Img from "../components/Img.jsx";
import CtaSection from "../components/CtaSection.jsx";
import { Sun, Planet, Splat, Spiral } from "../components/Doodles.jsx";

/* Tailwind sınıfları tam yazılmalı (dinamik birleştirme purge edilir) */
const tone = {
  pink: { card: "border-pink", tile: "bg-pink-soft", chip: "bg-pink-soft text-pink", dot: "bg-pink", time: "text-pink", img: "border-pink", glow: "hover:shadow-[0_22px_44px_rgba(247,63,126,.20)]" },
  sun:  { card: "border-sun",  tile: "bg-sun-soft",  chip: "bg-sun-soft text-[#B8860B]", dot: "bg-sun", time: "text-[#B8860B]", img: "border-sun", glow: "hover:shadow-[0_22px_44px_rgba(255,200,61,.30)]" },
  teal: { card: "border-teal", tile: "bg-teal-soft", chip: "bg-teal-soft text-[#0E8AA3]", dot: "bg-teal", time: "text-[#0E8AA3]", img: "border-teal", glow: "hover:shadow-[0_22px_44px_rgba(31,181,209,.22)]" },
  leaf: { card: "border-leaf", tile: "bg-leaf-soft", chip: "bg-leaf-soft text-[#5E8F16]", dot: "bg-leaf", time: "text-[#5E8F16]", img: "border-leaf", glow: "hover:shadow-[0_22px_44px_rgba(125,185,46,.24)]" },
};

const classes = [
  {
    icon: "⭐",
    name: "Bilim Yıldızları Sınıfı",
    tagline: "Meraklı zihinler, parlak yarınlar",
    color: "sun",
    age: "3 – 4 Yaş",
    capacity: "12 Çocuk",
    teacher: "Zeynep Kaya",
    role: "Okul Öncesi Eğitmeni",
    about:
      "Miniklerin etraflarındaki dünyayı deneyler, eğlenceli gözlemler ve oyunlarla keşfettikleri heyecan dolu bir sınıf. Bilim Yıldızları, çocukların merak duygusunu besleyerek öğrenmeyi eğlenceli hale getirir.",
    activities: [
      ["08:30", "Güne başlangıç çemberi & bulmaca saati"],
      ["09:30", "Basit doğa ve fen deneyleri"],
      ["10:30", "Taze meyve ve sağlıklı atıştırmalık molası"],
      ["11:30", "Keşif halısında interaktif hikaye"],
      ["13:00", "Dinlenme ve sakinlik saati"],
    ],
    features: ["Deney köşesi", "2 öğretmen desteği", "Günlük fotoğraf paylaşımı", "Doğa gözlem alanı"],
  },
  {
    icon: "🚀",
    name: "Minik Bilginler Sınıfı",
    tagline: "Küçük adımlarla büyük keşiflere",
    color: "teal",
    age: "4 – 5 Yaş",
    capacity: "14 Çocuk",
    teacher: "Ahmet Yılmaz",
    role: "Erken Çocukluk Eğitmeni",
    about:
      "Minik Bilginler sınıfımız; sayıları, kavramları ve kelimeleri oyunlarla öğrenir. Takım çalışması, problem çözme becerileri ve sanat etkinlikleriyle çocuklarımızın özgüvenini artırıyoruz.",
    activities: [
      ["08:30", "Sabah selamlaşması & takvim çalışması"],
      ["09:15", "Rakamlar, sayma oyunları & bulmacalar"],
      ["10:30", "Yaratıcı sanat ve boyama atölyesi"],
      ["11:30", "Grup projeleri ve drama oyunları"],
      ["12:45", "Serbest oyun ve dinlenme"],
    ],
    features: ["Matematik ve mantık köşesi", "Sanat stüdyosu", "Müzik ve ritim", "Haftalık tematik projeler"],
  },
  {
    icon: "🐝",
    name: "Çalışkan Arılar Sınıfı",
    tagline: "Büyük okula neşeyle hazırlanıyoruz",
    color: "leaf",
    age: "5 – 6 Yaş",
    capacity: "16 Çocuk",
    teacher: "Fatma Demir",
    role: "İlkokula Hazırlık Öğretmeni",
    about:
      "İlkokula hazırlık sınıfımız. Çalışkan Arılar; el becerilerini geliştiren çalışmalar, temel okuryazarlık oyunları ve rehberli projelerle çocukları ilkokul hayatına neşeyle hazırlar.",
    activities: [
      ["08:30", "Günün sorumlulukları & sabah toplantısı"],
      ["09:15", "Temel okuma-yazmaya hazırlık çalışmaları"],
      ["10:30", "Akıl oyunları & mantık egzersizleri"],
      ["11:30", "Bahçe etkinlikleri ve ekim gözlemleri"],
      ["12:30", "Paylaşım saati & serbest etkinlik"],
    ],
    features: ["İlkokula hazırlık müfredatı", "Öğrenme günlükleri", "Bahçe ve ekim alanı", "Okul gezileri"],
  },
];

const Cloud = ({ className = "", style }) => (
  <svg viewBox="0 0 120 64" className={className} style={style} aria-hidden>
    <g fill="#fff" stroke="#BFE9F2" strokeWidth="2.5">
      <ellipse cx="60" cy="42" rx="46" ry="16" />
      <ellipse cx="38" cy="32" rx="20" ry="18" />
      <ellipse cx="70" cy="26" rx="24" ry="20" />
    </g>
    <g fill="#fff"><ellipse cx="60" cy="43" rx="44" ry="14" /></g>
  </svg>
);

const Tile = ({ label, value, sub, bg }) => (
  <div className={`rounded-2xl px-4 py-3 transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03] ${bg}`}>
    <p className="text-sm font-semibold text-ink/70">{label}</p>
    <p className="mt-0.5 text-lg font-extrabold leading-tight">{value}</p>
    {sub && <p className="mt-0.5 text-sm text-ink/70">{sub}</p>}
  </div>
);

export default function Classes() {
  return (
    <>
      <style>{`
        @keyframes kd-sway {
          0%,100% { transform: translateY(0) rotate(-7deg); }
          50%     { transform: translateY(-9px) rotate(7deg); }
        }
        @keyframes kd-drift {
          0%,100% { transform: translateX(0); }
          50%     { transform: translateX(26px); }
        }
        @keyframes kd-wiggle {
          0%,100% { transform: rotate(0) scale(1); }
          25%     { transform: rotate(-14deg) scale(1.15); }
          75%     { transform: rotate(14deg) scale(1.15); }
        }
        .kd-sway    { animation: kd-sway 4.5s ease-in-out infinite; }
        .kd-drift   { animation: kd-drift 12s ease-in-out infinite; }
        .kd-icon:hover { animation: kd-wiggle .7s ease-in-out; }
        .kd-underline { background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat; transition: background-size .35s ease; }
        .kd-underline:hover { background-size: 100% 2px; }
        @media (prefers-reduced-motion: reduce) {
          .kd-sway, .kd-drift { animation: none; }
          .kd-icon:hover { animation: none; }
        }
      `}</style>

      <PageHero crumb="Sınıflarımız" title="Sınıflarımız" />

      {/* Arka plan tamamen sade beyaz yapıldı */}
      <div className="relative -mt-px overflow-hidden bg-white">
        {/* Süzülen minik karalamalar (seyrek ve tatlı dokunuşlar) */}
        <Cloud className="kd-drift pointer-events-none absolute left-[4%] top-[70px] hidden w-[120px] md:block" />
        <Cloud className="kd-drift pointer-events-none absolute right-[6%] top-[250px] hidden w-[96px] md:block" style={{ animationDelay: "3s" }} />
        <Sun className="animate-float pointer-events-none absolute right-[5%] top-[40px] hidden w-[78px] md:block" />
        <Planet className="animate-float-slow pointer-events-none absolute left-[3%] top-[900px] hidden w-[100px] lg:block" />
        <Splat className="animate-float pointer-events-none absolute right-[4%] top-[1500px] hidden w-[80px] lg:block" />
        <Spiral className="animate-float-slow pointer-events-none absolute left-[2%] top-[2250px] hidden w-[120px] lg:block" />

        {/* Giriş */}
        <section className="container-page relative z-10 pb-6 pt-10 text-center md:pt-14">
          <Eyebrow>Umut Kreş Sınıflarını Keşfedin</Eyebrow>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-ink/75">
            Umut Kreş'in her sınıfı; küçük gruplar, şefkatli öğretmenler ve oyun ile öğrenmeyi dengeleyen günlük akışıyla çocuklarınız için güvenli ve neşeli bir dünyadır.
          </p>
          <div className="mt-6 flex justify-center gap-3 text-3xl" aria-hidden>
            {["⭐", "🚀", "🐝"].map((e, i) => (
              <span key={e} className="kd-sway inline-block" style={{ animationDelay: `${i * 0.5}s` }}>{e}</span>
            ))}
          </div>
        </section>

        {/* Sınıf kartları */}
        <section className="container-page relative z-10 space-y-10 pb-28 pt-10 md:space-y-14">
          {classes.map((c, i) => {
            const t = tone[c.color];
            const flip = i % 2 === 1;
            return (
              <article
                key={c.name}
                className={`group grid grid-cols-1 gap-6 rounded-[32px] border-2 border-dashed bg-white p-4 transition-all duration-500 ease-out hover:-translate-y-2 md:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:p-8 ${t.card} ${t.glow}`}
              >
              {/* Görsel */}
<div className={`relative ${flip ? "lg:order-2" : ""}`}>
  <div className={`overflow-hidden rounded-[26px] border-[5px] bg-white transition-all duration-500 group-hover:-rotate-1 group-hover:scale-[1.015] ${t.img}`}>
    <img
      src={`/images/classes/c${i + 1}.jpg`}
      alt={c.name}
      className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-[340px] lg:h-full lg:min-h-[480px]"
      onError={(e) => {
        // Eğer .jpg bulunamazsa otomatik .png dene
        if (!e.target.dataset.tried) {
          e.target.dataset.tried = "true";
          e.target.src = `/images/classes/c${i + 1}.png`;
        }
      }}
    />
  </div>
  <span
    className="kd-icon kd-sway absolute -top-5 left-4 grid h-16 w-16 cursor-default place-items-center rounded-full bg-white text-4xl shadow-lg md:left-6 md:h-20 md:w-20 md:text-5xl"
    style={{ animationDelay: `${i * 0.4}s` }}
  >
    {c.icon}
  </span>
</div>

                {/* Detaylar */}
                <div className="flex flex-col py-2 lg:pr-2">
                  <h2 className="text-3xl leading-tight md:text-4xl">{c.name}</h2>
                  <p className="mt-2 font-hand text-xl text-pink">{c.tagline}</p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Tile label="Yaş Grubu" value={c.age} bg={t.tile} />
                    <Tile label="Sınıf Mevcudu" value={c.capacity} bg={t.tile} />
                    <Tile label="Sınıf Öğretmeni" value={c.teacher} sub={c.role} bg={t.tile} />
                  </div>

                  <p className="mt-6 leading-7 text-ink/75">{c.about}</p>

                  <h3 className="mt-7 text-xl">{c.name}nda Bir Gün</h3>
                  <ul className="mt-3 space-y-2.5">
                    {c.activities.map(([time, what]) => (
                      <li key={time} className="group/row flex items-start gap-3">
                        <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-300 group-hover/row:scale-150 ${t.dot}`} />
                        <span className={`w-14 shrink-0 font-extrabold ${t.time}`}>{time}</span>
                        <span className="text-ink/80 transition-transform duration-300 group-hover/row:translate-x-1">{what}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {c.features.map((f) => (
                      <span key={f} className={`cursor-default rounded-pill px-4 py-2 text-sm font-extrabold transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-md ${t.chip}`}>
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Button to="/iletisim" size="md">Okul Turu Randevusu Al</Button>
                    <Link to="/teachers" className="kd-underline pb-0.5 font-extrabold transition-colors hover:text-pink">
                      Öğretmenlerimizi Tanıyın
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>

      <CtaSection />
    </>
  );
}