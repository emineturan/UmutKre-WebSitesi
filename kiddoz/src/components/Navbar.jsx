import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "./Button.jsx";
import Logo from "./Logo.jsx";

// "Tüm Sayfalar" açılır menüsü
const dropdown = [
  ["Ana Sayfa", "/"],
  ["Hakkımızda", "/hakkimizda"],
  ["Etkinlikler", "/etkinlikler"],
  ["Sınıflarımız", "/siniflar"],
  ["Öğretmenlerimiz", "/teachers"],
  ["Galeri", "/galeri"],
  ["Veli Yorumları", "/testimonials"],
  ["İletişim", "/iletisim"],
];

// Masaüstü sol menü linkleri
const mainLinks = [
  ["Etkinlikler", "/etkinlikler"],
  ["Sınıflarımız", "/siniflar"],
  ["Öğretmenlerimiz", "/teachers"],
];

// Mobil menü
const mobile = [
  ["Ana Sayfa", "/"],
  ["Hakkımızda", "/hakkimizda"],
  ["Etkinlikler", "/etkinlikler"],
  ["Sınıflarımız", "/siniflar"],
  ["Öğretmenlerimiz", "/teachers"],
  ["Galeri", "/galeri"],
  ["Veli Yorumları", "/testimonials"],
  ["İletişim", "/iletisim"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const link = "text-[16px] xl:text-[18px] font-semibold text-ink transition-colors hover:text-pink whitespace-nowrap";
  const active = ({ isActive }) => `${link} ${isActive ? "!text-pink" : ""}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-5">
      <div className="container-page">
        <nav className="relative flex h-[64px] items-center justify-between rounded-pill border border-ink/10 bg-white/95 px-4 md:h-[74px] md:px-8 shadow-[0_4px_20px_rgba(26,21,48,.06)] backdrop-blur">

          {/* Sol Kısım: Açılır Menü + Linkler */}
          <div className="flex items-center gap-4 xl:gap-6">
            {/* Mobil hamburger butonu */}
            <button className="grid h-10 w-10 place-items-center text-2xl lg:hidden" aria-label="Menü" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? "✕" : "☰"}
            </button>

            {/* Masaüstü Sol Linkler */}
            <div className="hidden items-center gap-4 xl:gap-6 lg:flex">
              <div className="relative" onMouseEnter={() => setSub(true)} onMouseLeave={() => setSub(false)}>
                <button className={`${link} flex items-center gap-1.5 py-6`} aria-haspopup="true" aria-expanded={sub}>
                  Tüm Sayfalar
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m6 9 6 6 6-6" /></svg>
                </button>
                {sub && (
                  <ul className="absolute left-0 top-[85%] w-52 rounded-3xl border border-ink/10 bg-white p-3 shadow-lg">
                    {dropdown.map(([n, p]) => (
                      <li key={p}>
                        <NavLink to={p} onClick={() => setSub(false)} className="block rounded-xl px-4 py-2 font-semibold transition-colors hover:bg-pink-soft">{n}</NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {mainLinks.map(([n, p]) => (
                <NavLink key={p} to={p} className={active}>{n}</NavLink>
              ))}
            </div>
          </div>

          {/* Logo */}
          <Link to="/" className="flex items-center justify-center" aria-label="Umut Kreş Ana Sayfa">
            <Logo />
          </Link>

          {/* Sağ Kısım: Randevu Butonu */}
          <Button to="/iletisim" arrow={false} size="md" className="!px-3 !py-2.5 !text-xs sm:!text-sm md:!px-6 md:!py-3.5 md:!text-base whitespace-nowrap">
            Randevu Al
          </Button>
        </nav>

        {/* Mobil Açılır Menü */}
        {open && (
          <ul className="mt-2 rounded-3xl bg-white p-3 shadow-lg lg:hidden">
            {mobile.map(([n, p]) => (
              <li key={p}>
                <NavLink
                  onClick={() => setOpen(false)}
                  to={p}
                  className={({ isActive }) => `block rounded-xl px-4 py-3 font-semibold hover:bg-pink-soft ${isActive ? "text-pink" : ""}`}
                >
                  {n}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}