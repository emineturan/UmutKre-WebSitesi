import { useState } from "react";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import Wave from "../components/Wave.jsx";

const focus = [
  ["🤲", "Umut Kreş'te Odak Alanlarımız", "Çocuklarınızın kendilerini güvende, korunan ve mutlu hissettikleri sıcak bir yuva sunuyoruz.", "bg-cream", "bg-leaf"],
  ["✅", "Bütüncül Gelişim", "Etkinliklerimiz çocuklarımızın duygusal, sosyal, fiziksel ve zihinsel gelişimini en iyi şekilde destekler.", "bg-cream", "bg-sun"],
  ["🔄", "Oyunla Öğrenme", "Yaratıcı aktivitelerden ilk keşif adımlarına kadar her aşamada eğlenerek öğrenmeyi teşvik ediyoruz.", "bg-[#F1FAFC]", "bg-teal"],
];

const field = "mt-3 h-[58px] w-full rounded-xl bg-white px-4 text-[17px] outline-none ring-2 ring-transparent transition placeholder:text-ink/70 focus:ring-pink/40";
const label = "block text-[17px] font-semibold";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <>
      <PageHero crumb="İletişim" title="Bizimle İletişime Geçin" />

      {/* İletişim bilgisi + form */}
      <section className="container-page py-20">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-5xl leading-[1.1] md:text-[56px]">İletişim Bilgileri</h2>
            <p className="mt-10 max-w-[330px] text-[17px] leading-8 text-ink/75">Güler yüzlü ekibimiz kayıt süreci, etkinliklerimiz ve ders saatlerimiz hakkında size yardımcı olmaya hazır.</p>

            <h3 className="mt-20 flex items-center gap-3 text-xl">📍 Adres</h3>
            <p className="mt-5 leading-8 text-ink/75">
              Umut Kreş ve Anaokulu<br />
              Kale Mahallesi, Keresteciler Sk. No:16<br />
              53020 Rize Merkez / Rize
            </p>

            <h3 className="mt-8 flex items-center gap-3 text-xl">📞 Bizi Arayın veya Ulaşın</h3>
            <div className="mt-5 space-y-3 text-ink/75">
              <p>Pazartesi – Cumartesi: 08:00 – 18:00</p>
              <p>Rize Merkez / Türkiye</p>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-2xl bg-cream p-8 md:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className={label}>Adınız<input className={field} placeholder="Ahmet" required /></label>
              <label className={label}>Soyadınız<input className={field} placeholder="Yılmaz" required /></label>
              <label className={label}>E-posta Adresiniz<input type="email" className={field} placeholder="ornek@gmail.com" required /></label>
              <label className={label}>Telefon Numaranız<input type="tel" className={field} placeholder="05XX XXX XX XX" required /></label>
            </div>
            <label className={`${label} mt-6`}>Mesajınız
              <textarea rows="4" className={`${field} h-[140px] resize-y py-4`} placeholder="Mesajınızı buraya yazabilirsiniz..." required />
            </label>
            <label className="mt-8 flex cursor-pointer items-center gap-3 text-[17px] text-ink/75">
              <input type="checkbox" required className="h-5 w-5 rounded-md accent-pink" />
              <span>Bizimle iletişime geçerek <b className="font-semibold text-ink">Gizlilik Politikamızı</b> kabul etmiş olursunuz.</span>
            </label>
            <Button as="button" type="submit" className="mt-8">Mesaj Gönder</Button>
            {sent && <p role="status" className="mt-5 font-bold text-leaf">Teşekkürler! Mesajınız alındı, en kısa sürede dönüş yapacağız. 🎈</p>}
          </form>
        </div>
      </section>

      {/* Geleceğe Umutla Bakıyoruz */}
      <section className="container-page pb-28 pt-4">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-5xl leading-[1.1] md:text-[56px]">Geleceğe Umutla Bakan Minik Yürekler Yetiştiriyoruz</h2>
            <p className="mt-6 max-w-[430px] text-[17px] leading-8 text-ink/70">Umut Kreş'te şefkat, oyun ve ilgiyle dolu her anın çocuklarımızın geleceğini güçlü bir şekilde şekillendirdiğine inanıyoruz.</p>
            <Button to="/iletisim" className="mt-10">Çocuğunuzu Kaydedin</Button>
          </div>
          <div className="space-y-6">
            {focus.map(([i, t, d, bg, ibg]) => (
              <article key={t} className={`group flex gap-5 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${bg}`}>
                <span className={`grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full text-2xl transition-transform duration-300 group-hover:rotate-12 ${ibg}`}>{i}</span>
                <div><h3 className="text-2xl">{t}</h3><p className="mt-4 max-w-sm leading-7 text-ink/75">{d}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Wave color="#FFF6EC" position="top" />
    </>
  );
}