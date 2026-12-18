import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

/* ⚠️ Bu üç değeri kreşin gerçek bilgileriyle değiştirin */
const INSTAGRAM_URL = "https://www.instagram.com/umutkres/";
const PHONE_DISPLAY = "0464 214 00 04";
const PHONE_HREF = "tel:+904640000000";
const EMAIL = "info@umutkres.com";

const links = [
  ["Ana Sayfa", "/"],
  ["Hakkımızda", "/hakkimizda"],
  ["Etkinlikler", "/etkinlikler"],
  ["Sınıflar", "/siniflar"],
  ["İletişim", "/iletisim"],
];

const col = "md:border-l-2 md:border-dashed md:border-pink md:pl-10";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-cream">
      <div className="container-page">
        <div className="border-t-2 border-dashed border-pink" />
        <div className="grid gap-10 py-16 md:grid-cols-[1.3fr_1fr_1.2fr_1fr] md:gap-0">

          {/* Logo ve Tanıtım */}
          <div className="md:pr-12">
            <Logo />
            <p className="mt-8 max-w-[260px] text-[17px] leading-8 text-ink/80">
              Umut Kreş, çocukların oyun oynayarak ve sevgiyle öğrendikleri sıcak bir yuvadır.
            </p>
            <div className="mt-12 flex gap-4">
              <a
                href={"https://www.instagram.com/rizeumutkres/"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Umut Kreş Instagram sayfası"
                className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition-all duration-300 hover:-translate-y-1 hover:bg-pink hover:shadow-lg"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Hızlı Bağlantılar */}
          <div className={col}>
            <h4 className="font-extrabold">Hızlı Bağlantılar</h4>
            <ul className="mt-6 space-y-5 text-[17px] text-ink/80">
              {links.map(([n, p]) => (
                <li key={n}>
                  <Link to={p} className="hover:text-pink">{n}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bize Ulaşın */}
          <div className={col}>
            <h4 className="font-extrabold">Bize Ulaşın</h4>
            <dl className="mt-6 space-y-5 text-[17px] text-ink/80">
              <div>
                <dt className="font-extrabold text-ink">📞 Telefon:</dt>
                <dd><a href={PHONE_HREF} className="hover:text-pink">{PHONE_DISPLAY}</a></dd>
              </div>
              <div>
                <dt className="font-extrabold text-ink">✉️ E-posta:</dt>
                <dd><a href={`mailto:${EMAIL}`} className="break-all hover:text-pink">{EMAIL}</a></dd>
              </div>
              <div>
                <dt className="font-extrabold text-ink">⏰ Çalışma Saatleri:</dt>
                <dd>Pzt – Cm | 08:00 – 18:00</dd>
              </div>
            </dl>
          </div>

          {/* Ziyaret Edin */}
          <div className={col}>
            <h4 className="font-extrabold">📍 Ziyaret Edin</h4>
            <p className="mt-6 font-extrabold">Adres</p>
            <p className="mt-2 text-[17px] leading-8 text-ink/80">
              Kale Mah. Keresteciler Sk. No:16, 53020 Rize Merkez / Rize
            </p>
          </div>

        </div>

        <div className="border-t-2 border-dashed border-pink" />

        {/* Alt Telif Alanı */}
        <div className="flex flex-wrap justify-between gap-3 py-8 text-[15px] text-ink/80">
          <p>© 2026 Umut Kreş ve Anaokulu. Tüm Hakları Saklıdır.</p>
          <p>Gizlilik Politikası &nbsp;|&nbsp; Kullanım Koşulları</p>
        </div>
      </div>
    </footer>
  );
}