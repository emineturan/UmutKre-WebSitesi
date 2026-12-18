import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import Eyebrow from "../components/Eyebrow.jsx";
import Wave from "../components/Wave.jsx";
import Img from "../components/Img.jsx";
import StatsRow from "../components/StatsRow.jsx";
import CtaSection from "../components/CtaSection.jsx";
import { Sun, Asterisk, Planet, Splat } from "../components/Doodles.jsx";
import { etkinlikler, why, activities, natureCards, seedSteps, gallery } from "../data/homeData.js";

/* ---------- Hero: bulut kenarlı clip-path ---------- */
const cloudPath = (() => {
  const top = [.10, .07, .12, .06, .10, .08, .12, .07, .10, .08, .11, .07];
  const bot = [.09, .12, .07, .11, .08, .12, .06, .10, .08, .11];
  let d = "M0 .12";
  top.forEach((h, i) => {
    const a = i / top.length, b = (i + 1) / top.length;
    d += `C${a} ${.12 - h} ${b} ${.12 - h} ${b} .12`;
  });
  d += "L1 .88";
  bot.forEach((h, i) => {
    const a = (bot.length - i) / bot.length, b = (bot.length - i - 1) / bot.length;
    d += `C${a} ${.88 + h} ${b} ${.88 + h} ${b} .88`;
  });
  return d + "Z";
})();

/* ---------- Hero: çocuk temalı yerleşik SVG sahne (fotoğraf yoksa görünür) ---------- */
const Kid = ({ x, y, skin, hair, shirt }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-40" y="46" width="80" height="120" rx="36" fill={shirt} />
    <circle r="48" fill={skin} />
    <path d="M-49 -4Q-50 -58 0 -56Q50 -58 49 -4Q32 -32 0 -28Q-32 -32 -49 -4Z" fill={hair} />
    <circle cx="-17" cy="6" r="5" fill="#1A1530" />
    <circle cx="17" cy="6" r="5" fill="#1A1530" />
    <circle cx="-30" cy="22" r="7" fill="#F73F7E" opacity=".25" />
    <circle cx="30" cy="22" r="7" fill="#F73F7E" opacity=".25" />
    <path d="M-15 22Q0 38 15 22" stroke="#1A1530" strokeWidth="4" strokeLinecap="round" fill="none" />
  </g>
);

function HeroArt() {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="kd-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9B8" />
          <stop offset="1" stopColor="#FFD3E0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="600" fill="url(#kd-sky)" />
      {/* gökkuşağı */}
      {["#F73F7E", "#FFC83D", "#7DB92E", "#1FB5D1"].map((c, i) => (
        <path key={c} d={`M${250 + i * 26} 470A${350 - i * 26} ${350 - i * 26} 0 0 1 ${950 - i * 26} 470`} fill="none" stroke={c} strokeWidth="22" opacity=".55" />
      ))}
      {/* güneş */}
      <circle cx="1060" cy="120" r="46" fill="#FFC83D" />
      {[...Array(10)].map((_, i) => (
        <line key={i} x1="1060" y1="52" x2="1060" y2="38" stroke="#FFC83D" strokeWidth="8" strokeLinecap="round" transform={`rotate(${i * 36} 1060 120)`} />
      ))}
      {/* bulutlar */}
      {[[150, 120], [330, 90], [880, 200]].map(([x, y], i) => (
        <g key={i} fill="#fff" opacity=".9">
          <ellipse cx={x} cy={y} rx="70" ry="28" />
          <ellipse cx={x - 30} cy={y - 18} rx="34" ry="26" />
          <ellipse cx={x + 24} cy={y - 24} rx="40" ry="30" />
        </g>
      ))}
      {/* balonlar */}
      {[["#F73F7E", 90, 250], ["#1FB5D1", 140, 215]].map(([c, x, y]) => (
        <g key={c}>
          <line x1={x} y1={y + 44} x2="115" y2="420" stroke="#1A1530" strokeWidth="2" opacity=".5" />
          <ellipse cx={x} cy={y} rx="34" ry="42" fill={c} />
        </g>
      ))}
      {/* zemin + halı */}
      <rect y="430" width="1200" height="170" fill="#F8C46B" />
      <ellipse cx="600" cy="520" rx="540" ry="64" fill="#F73F7E" opacity=".22" />
      {/* çocuklar */}
      <Kid x={330} y={330} skin="#F6C9A0" hair="#7A4A21" shirt="#1FB5D1" />
      <Kid x={480} y={350} skin="#E8B48A" hair="#1A1530" shirt="#F73F7E" />
      <Kid x={610} y={320} skin="#FBD7B5" hair="#E9B84A" shirt="#FFC83D" />
      <Kid x={740} y={350} skin="#C98E63" hair="#2B1B12" shirt="#7DB92E" />
      <Kid x={880} y={330} skin="#F6C9A0" hair="#B5532B" shirt="#A66BE6" />
      {/* oyuncak bloklar */}
      {[["#F73F7E", 430], ["#1FB5D1", 480], ["#7DB92E", 780], ["#FFC83D", 830]].map(([c, x], i) => (
        <rect key={x} x={x} y={500 + (i % 2) * 14} width="46" height="46" rx="8" fill={c} transform={`rotate(${i % 2 ? 8 : -8} ${x + 23} 523)`} />
      ))}
    </svg>
  );
}

const Head = ({ eyebrow, children, center = true }) => (
  <div className={center ? "text-center" : ""}>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="mt-3 text-4xl leading-[1.15] md:text-[52px]">{children}</h2>
  </div>
);

const quotes = [
  ["Umut Kreş çocuğum için harika bir deneyim oldu. Öğretmenler çok ilgili, ortam son derece güvenli ve çocuğum her sabah okula hevesle gidiyor.", "Sevgi M., Veli"],
  ["Kızım oyun oynayarak o kadar çok şey öğrendi ki! Ekip çok sıcak, sabırlı ve işlerini gerçekten sevgiyle yapıyorlar.", "Ahmet T., Veli"],
];

export default function Home() {
  const [slide, setSlide] = useState(0);

  return (
    <>
      {/* HERO */}
      <section className="doodle-bg relative overflow-hidden pt-[130px] text-center md:pt-[170px]">
        <svg width="0" height="0" className="absolute" aria-hidden>
          <defs>
            <clipPath id="kd-cloud" clipPathUnits="objectBoundingBox"><path d={cloudPath} /></clipPath>
          </defs>
        </svg>

        <div className="container-page relative">
          <Sun className="animate-float absolute left-[2%] top-6 hidden w-[84px] md:block" />
          <Asterisk className="animate-spin-slow absolute right-[11%] top-[-10px] hidden w-[96px] md:block" />
          <Planet className="animate-float-slow absolute right-[4%] top-[250px] hidden w-[120px] md:block" />
          <Splat className="animate-float absolute left-[13%] top-[330px] hidden w-[92px] md:block" />

          <p className="font-hand text-xl text-pink md:text-2xl">Büyük Şefkat, Neşeli Oyun Anları</p>
          <h1 className="mx-auto mt-4 max-w-[860px] text-5xl leading-[1.12] md:text-[76px]">Küçük Zihinlerin Büyük Hayaller Yeşerttiği Yuva</h1>
          <p className="mx-auto mt-8 max-w-[520px] text-lg leading-8 text-ink/75">
            Öğrenmenin oyun hissi verdiği; her çocuğun özgüven, yaratıcılık ve sevgiyle büyüdüğü neşeli kreşimiz Umut Kreş'e hoş geldiniz.
          </p>
          <Button to="/iletisim" className="mt-10">Çocuğunuzu Kaydedin</Button>
        </div>

        {/* TAM GENİŞLİK: sarı konturlu bulut kenarlı görsel alanı */}
        <div className="relative mt-4 h-[380px] w-full sm:h-[480px] md:h-[600px]">
          <div className="absolute inset-0 bg-sun" style={{ clipPath: "url(#kd-cloud)", transform: "scale(1.006, 1.012)" }} />
          <div className="absolute inset-0 overflow-hidden bg-cream" style={{ clipPath: "url(#kd-cloud)" }}>
            <HeroArt />
            <img
              src="/images/hero.jpg"
              alt="Resim yapan mutlu çocuklar"
              className="absolute inset-0 h-full w-full object-cover"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>
        </div>
      </section>

      {/* HAKKINDA + İSTATİSTİKLER */}
      <section className="bg-cream pb-24 pt-16">
        <div className="container-page text-center">
          <Eyebrow>Umut Kreş Hakkında</Eyebrow>
          <p className="mx-auto mt-5 max-w-4xl text-2xl font-extrabold leading-[1.4] sm:text-3xl md:text-[40px]">
            Umut Kreş'te çocukluğun neşeli, anlamlı ve merak dolu olması gerektiğine inanıyoruz. Şefkatli ve deneyimli öğretmenlerimizle her gün yaratıcılığı, özgüveni ve merak duygusunu besliyoruz. Minik öğrencilerimizin her gün daha akıllı, daha nazik ve daha güçlü büyümelerine rehberlik ediyoruz.
          </p>
          <div className="mt-20"><StatsRow /></div>
        </div>
      </section>
      <Wave color="#FFF6EC" position="bottom" />

      {/* ETKİNLİKLER */}
      <section className="py-24">
        <div className="container-page">
          <Head eyebrow="Etkinlikler ve Sınıflar" center={false}>Gelişen Zihinler İçin<br />Eğlenceli Etkinlikler</Head>
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {etkinlikler.map((p) => (
              <Card key={p.name} color={p.color} dashed className={p.bg}>
                <Img src={p.img} alt={p.name} className="h-[185px] w-full rounded-2xl object-cover" />
                <div className="px-3 pb-3 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-1"><h3 className="text-2xl">{p.icon} {p.name}</h3><span className="text-sm text-ink/70">{p.age}</span></div>
                  <p className="mt-4 leading-7 text-ink/75">{p.text}</p>
                  <Link to="/etkinlikler" className="mt-5 inline-block border-b-2 border-ink font-extrabold transition-colors hover:border-pink hover:text-pink">Detaylı Bilgi</Link>
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-14 text-center"><Button to="/etkinlikler">Tüm Etkinlikleri İnceleyin</Button></div>
        </div>
      </section>
      <Wave color="#FFF6EC" position="top" />

      {/* NEDEN BİZ */}
<section className="bg-cream pb-24 pt-10">
  <div className="container-page">
    <Head eyebrow="Neden Bizi Seçmelisiniz?">
      Sevgiyle Büyüyen Yürekler,<br />Yeşeren Hayaller
    </Head>
    <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
      <div className="animate-float-slow relative" style={{ "--r": "-2deg" }}>
        <img 
          src="/images/why.jpg" 
          alt="Umut Kreş - Oynayan çocuklar" 
          className="h-[560px] w-full rounded-[36px] border-[6px] border-peach object-cover shadow-md" 
          onError={(e) => {
            if (!e.target.dataset.tried) {
              e.target.dataset.tried = "true";
              e.target.src = "/images/why.jpeg"; // Bulunamazsa .jpeg dene
            }
          }}
        />
        <span className="absolute right-6 -top-4 text-5xl drop-shadow">📌</span>
      </div>
      <div className="space-y-4">
        {why.map(([ic, t, d, bg, ibg]) => (
          <div key={t} className={`flex gap-4 rounded-2xl border border-ink/5 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${bg}`}>
            <span className={`grid h-[64px] w-[64px] shrink-0 place-items-center rounded-xl text-3xl md:h-[72px] md:w-[72px] md:text-4xl ${ibg}`}>{ic}</span>
            <div>
              <h3 className="text-xl md:text-2xl font-bold">{t}</h3>
              <p className="mt-2 leading-7 text-ink/75">{d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
<Wave color="#FFF6EC" position="bottom" />

      {/* ÖĞRENME ETKİNLİKLERİ + DOĞAYLA BÜTÜNLEŞME */}
      <section className="py-24">
        <div className="container-page">
          <Head eyebrow="Öğrenme Etkinlikleri" center={false}>Minik Zihinlere İlham Veren<br />Eğlenceli Etkinlikler</Head>
          <div className="mt-14 space-y-6">
            {activities.map(([n, ic, t, d]) => (
              <article key={n} className="group grid items-center gap-4 rounded-card border border-ink/10 px-6 py-8 transition-all duration-300 hover:-translate-y-1 hover:border-pink/40 hover:shadow-lg md:grid-cols-[1fr_1fr_2fr] md:px-8">
                <span className="self-start text-xl font-extrabold">{n}</span>
                <span className="text-6xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 md:text-7xl">{ic}</span>
                <div><h3 className="text-3xl md:text-4xl">{t}</h3><p className="mt-6 max-w-lg leading-7 text-ink/75">{d}</p></div>
              </article>
            ))}
          </div>

          {/* DOĞAYLA BÜTÜNLEŞME */}
          <div className="relative mt-10 overflow-hidden rounded-[32px] border-[3px] border-leaf bg-gradient-to-br from-leaf-soft via-[#F6FCE4] to-white p-5 md:mt-14 md:p-8">
            <span aria-hidden className="animate-float-slow pointer-events-none absolute -right-3 -top-3 text-7xl opacity-30 md:text-8xl">🌿</span>
            <div className="relative grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div className="animate-float-slow relative" style={{ "--r": "-2deg" }}>
                <Img src="/images/Nature.jpg" alt="Bahçede tohum eken çocuklar" w={640} h={520} className="h-[260px] w-full rounded-[26px] border-[5px] border-leaf object-cover sm:h-[340px] lg:h-[430px]" />
                <span className="absolute -left-2 -top-5 grid h-16 w-16 place-items-center rounded-full bg-white text-4xl shadow-lg">🌻</span>
              </div>
              <div>
                <span className="inline-flex items-center gap-2 rounded-pill bg-leaf px-4 py-2 font-hand text-lg text-white">🌿 Doğayla Bütünleşen Kreş</span>
                <h3 className="mt-4 text-3xl leading-tight md:text-4xl">Umut Kreş'te Minik Eller Toprakla Buluşuyor</h3>
                <p className="mt-4 leading-7 text-ink/75">
                  Çocuklarımız sınıfın dışında da öğrenir. Bahçemizde oynar, tohum eker, fidanlarını sular ve her gün biraz daha büyüdüklerini gururla izlerler. Doğayı severek büyüyen çocuklar, canlılara ve çevreye saygıyı da oyunla öğrenir.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {natureCards.map(([ic, t, d, bg]) => (
                    <div key={t} className={`rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${bg}`}>
                      <span className="text-3xl">{ic}</span>
                      <h4 className="mt-2 text-lg font-extrabold">{t}</h4>
                      <p className="mt-1 text-sm leading-6 text-ink/75">{d}</p>
                    </div>
                  ))}
                </div>
                <ol className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Tohumdan çiçeğe">
                  {seedSteps.map(([e, t], i) => (
                    <li key={t} className="flex items-center gap-2">
                      <span className="animate-float grid h-11 w-11 place-items-center rounded-full bg-white text-2xl shadow" style={{ animationDelay: `${i * 0.4}s` }}>{e}</span>
                      <span className="text-sm font-bold">{t}</span>
                      {i < seedSteps.length - 1 && <span aria-hidden className="text-leaf">→</span>}
                    </li>
                  ))}
                </ol>
                <Button to="/galeri" size="md" className="mt-7">Doğa Etkinliklerini Gör</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Wave color="#FFF6EC" position="top" />

      {/* GALERİ (Mutlu Anlar) */}
<section className="bg-cream pb-28 pt-24">
  <div className="container-page">
    <Head eyebrow="Mutlu Anlar">
      Gülümsemeler, Eğlence ve<br />Uygulamalı Öğrenme
    </Head>
    <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
      {gallery.map(([img, c, dashed, span, h], i) => (
        <Card key={i} color={c} dashed={dashed} className={span}>
          <img
            src={img}
            alt={`Umut Kreş Mutlu Anlar ${i + 1}`}
            className={`w-full rounded-xl object-cover ${h}`}
            onError={(e) => {
              // .jpeg bulunamazsa .jpg dene
              if (!e.target.dataset.tried) {
                e.target.dataset.tried = "true";
                e.target.src = img.replace(".jpeg", ".jpg");
              }
            }}
          />
        </Card>
      ))}
    </div>
  </div>
</section>

     {/* VELİ YORUMLARI (Slider) */}
<section
  className="relative grid min-h-[560px] place-items-center bg-cover bg-center px-5 py-16 md:min-h-[620px]"
  style={{
    backgroundImage: "url('/images/testimonial-bg.jpg')"
  }}
>
  {/* Yazıların okunabilirliğini artırmak için çok hafif yumuşak koruyucu katman */}
  <div className="absolute inset-0 bg-black/10"></div>

  <div
    className="relative z-10 w-full max-w-[940px] bg-white px-6 py-14 text-center md:px-24 md:py-16 shadow-xl"
    style={{ outline: "10px dotted #fff", outlineOffset: "-5px" }}
  >
    <div className="text-8xl font-black leading-none text-sun">“</div>
    <p className="mx-auto mt-2 max-w-2xl text-xl font-extrabold leading-snug sm:text-2xl md:text-[32px]">
      {quotes[slide][0]}
    </p>
    <div className="mx-auto my-8 h-[3px] max-w-2xl bg-gradient-to-r from-transparent via-sun to-transparent" />
    <div className="text-2xl text-sun">★★★★★</div>
    <p className="mt-2 text-xl font-bold text-ink/80">{quotes[slide][1]}</p>

    {/* Mobil Oklar */}
    <div className="mt-8 flex justify-center gap-4 lg:hidden">
      {[["‹", -1], ["›", 1]].map(([s, d]) => (
        <button
          key={s}
          aria-label={d < 0 ? "Önceki" : "Sonraki"}
          onClick={() => setSlide((slide + d + quotes.length) % quotes.length)}
          className="h-12 w-12 rounded-full border-2 border-ink/20 text-3xl leading-none text-ink transition hover:scale-110 hover:bg-pink-soft"
        >
          {s}
        </button>
      ))}
    </div>

    {/* Masaüstü Oklar */}
    {[["‹", "left-[-70px]", -1], ["›", "right-[-70px]", 1]].map(([s, pos, d]) => (
      <button
        key={s}
        aria-label={d < 0 ? "Önceki" : "Sonraki"}
        onClick={() => setSlide((slide + d + quotes.length) % quotes.length)}
        className={`absolute top-1/2 hidden h-[60px] w-[60px] -translate-y-1/2 rounded-full border-2 border-white bg-ink/30 text-4xl text-white backdrop-blur-sm transition hover:scale-110 hover:bg-ink/50 lg:block ${pos}`}
      >
        {s}
      </button>
    ))}
  </div>
</section>

      {/* UMUT KREŞ'E KATILIN */}
      <CtaSection />
    </>
  );
}