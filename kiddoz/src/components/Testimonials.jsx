import { useState } from "react";
import Button from "./Button.jsx";
import Eyebrow from "./Eyebrow.jsx";

const reviews = [
  {
    name: "vedat önelge",
    program: "Google Yorumu",
    bg: "bg-[#D9F6FB]",
    img: "/images/avatars/a1.jpg",
    text: "Bir kızımdan sonra oğlumu da severek, gözüm arkada kalmadan verdim. Etkinlikler gerçekten harika. 2.5 yaşında oğlumun 2.yılı ve severek koşarak gidiyor bizim için en önemlisi bu. Ayten hocamın yönetiminde, Çiğdem hocamın yüksek enerjisi ve yaratıcı etkinlikleri , çalışanların güler yüzü ve ilgisi bizi ve yavrumuzu çok mutlu ederken güzel bir altyapıyla okulöncesini geçiriyorlar.."
  },
  {
    name: "Emine Turan",
    program: "Google Yorumu",
    bg: "bg-[#FFEBC8]",
    img: "/images/avatars/a2.jpg",
    text: "Kızım uzun süredir kreşte eğitim görüyor. Konuşmasını, el becerisini oldukça geliştirdi. İlgili öğretmenler ve kaliteli bir idare birleşince ortaya muhteşem bir iş çıkmış. İlgilenen herkese teşekkür ediyorum. Çok memnunun, tavsiye ederim."
  },
  {
    name: "Merve Özer",
    program: "Google Yorumu",
    bg: "bg-[#EEFAC9]",
    img: "/images/avatars/a3.jpg",
    text: "İlk oğlumda keşfettim burayı ikinci oğlumuda umut kreşe verdim . Ben inanılmaz memnunum buraya yazacağım memnuniyetim insanları şaşırtacak türden olabilir ama çocuğumla ilgi iletişim harikaaa harikaaa. Tüm öğretmenlerin tatlı güler yüzü ayten hocamın harika bir insan oluşu ben orayı kendimden görmem çiğdemmm öğretmenin cana yakınlığı çocuklara sevgisi anlatılamıcak kadar içten yakın samimi ben çok memnunum çok razıyım çok seviyorum. Hepsinden Allah razı olsun 💗"
  },
  {
    name: "Öznur",
    program: "Google Yorumu",
    bg: "bg-[#FFD9E6]",
    img: "/images/avatars/a4.jpg",
    text: "İlk gittiğim andan itibaren zerre pişmanlık ve tereddüt yaşamadığım her zaman iyi ki dediğim canım kreşimiz...öğretmenlerimizin çok samimi ve içten olmaları her gün güleryüzle karşılamaları çok güzel.oğluma olan ilgi ve alakaları her gün yeni birşey öğrenerek ve çok mutlu eve gelmesinden çok net anlaşılıyor. Çiğdem öğretmenimizin bütün çocuklara ve velilere güleryüzlü ve samimi davranması bu işi çok severek yaptığını gösteriyor tamamen yürekten bir gönüllülük bu...iyi ki umut kreş diyorum aşırı memnunuz"
  },
  {
    name: "Merve Burak",
    program: "Google Yorumu",
    bg: "bg-[#FFE3B0]",
    img: "/images/avatars/a5.jpg",
    text: "Bir anne için en büyük mutluluk, çocuğunu kapıdan içeri bırakırken arkasına bakmadığını, hatta oraya koşarak gittiğini görmektir. Kızım burada sadece eğitim almıyor, çok seviliyor ve önemseniyor. Eve her gün yüzünde kocaman bir gülümsemeyle, yeni bir şeyler öğrenmiş olmanın heyecanıyla dönüyor. Gözüm hiç arkada kalmıyor, iyi ki yollarımız kesişmiş. Tüm ekibe kalpten teşekkür ederiz :)"
  },
  {
    name: "Şükran Krtc",
    program: "Google Yorumu",
    bg: "bg-[#E9E4FB]",
    img: "/images/avatars/a6.jpg",
    text: "Güvenli, eğlenceli, bol aktiviteli , bahçesine tohumlar saçılabilen güzel kreşimiz. Ayten hanımın tecrübesi güler yüzlü genç öğretmenlerimizin bitmeyen enerjileriyle birleşince istediğimiz kreş/ev ortamını sağladı. Okulun içini çocuğa özel her gün paylaşılan fotoğraflarla rahatlıkla görebiliyoruz. Çocuklar kahvaltı harici öğlen ve ikindi olmak üzere iki ana öğün yemek yedikleri için aç mı kaldılar korkusu yaşamıyoruz. Bu yaş grubu için aradığımız güven ve sevgi ortamını fazlasıyla karşılıyor."
  },
  {
    name: "Amir Kagan",
    program: "Google Yorumu",
    bg: "bg-[#FFD1D3]",
    img: "/images/avatars/a7.jpg",
    text: "Doğanın kalbinde şirin mavi okulumuz Rize deki ikinci evimiz oldu tecrübeli kadrosuyla muhteşem iyikimiz gözüm kapalı emanet edebildiğim bir yer böyle okullar çoğalmalı Ayten öğretmenimizi ve Çiğdem öğretmenimizi çok seviyoruz tesadüfi bulmama rağmen asla pişman olmadığım bir okul"
  },
  {
    name: "GünerHafza ÇALIK",
    program: "Google Yorumu",
    bg: "bg-[#BDEDE4]",
    img: "/images/avatars/a8.jpg",
    text: "Rizenin en doğal kresi ...Ve çocukları için en iyisini düşünen değerli ogretmenleri ile .. teşekkür ediyorum...😊"
  }
];

function Avatar({ src, name }) {
  const [bad, setBad] = useState(false);
  const initials = name.split(" ").map((w) => w[0]).join("");
  if (bad) {
    return <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/80 text-lg font-extrabold text-pink">{initials}</span>;
  }
  return <img src={src} alt="" loading="lazy" onError={() => setBad(true)} className="h-14 w-14 shrink-0 rounded-full object-cover" />;
}

/**
 * <Testimonials />            → tüm yorumlar (Testimonials sayfası)
 * <Testimonials limit={4} />  → başlıklı önizleme + "Tüm Yorumları Oku" butonu
 */
export default function Testimonials({ limit }) {
  const list = limit ? reviews.slice(0, limit) : reviews;
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1064px] px-5">
        {limit && (
          <div className="mb-12 text-center">
            <Eyebrow>Veli Yorumları</Eyebrow>
            <h2 className="mt-3 text-4xl leading-[1.15] md:text-[52px]">Velilerimiz Umut Kreş'i Anlatıyor</h2>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {list.map((r) => (
            <article key={r.name} className={`flex flex-col rounded-[28px] border border-ink/5 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(26,21,48,.10)] md:p-8 ${r.bg}`}>
              <div className="text-2xl tracking-[.12em] text-[#FF5A36]" aria-label="5 üzerinden 5 yıldız">★★★★★</div>
              <p className="mt-5 flex-1 text-[17px] leading-8 text-ink/80">“{r.text}”</p>
              <div className="mt-7 flex items-center gap-4">
                <Avatar src={r.img} name={r.name} />
                <div>
                  <h3 className="text-lg font-bold">{r.name}</h3>
                  <p className="text-ink/70 text-sm">{r.program}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {limit && (
          <div className="mt-12 text-center"><Button to="/testimonials">Tüm Yorumları Oku</Button></div>
        )}
      </div>
    </section>
  );
}