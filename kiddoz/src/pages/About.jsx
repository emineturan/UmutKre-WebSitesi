import Card from "../components/Card.jsx";
import Eyebrow from "../components/Eyebrow.jsx";
import Img from "../components/Img.jsx";
import PageHero from "../components/PageHero.jsx";
import StatsRow from "../components/StatsRow.jsx";
import CtaSection from "../components/CtaSection.jsx";
import Wave from "../components/Wave.jsx";

const values = [
  ["🤝", "Şefkatle Bakım", "Empati ve nezaketle hareket ediyor; her çocuğun kendini güvende, değerli ve duygusal açıdan desteklenmiş hissetmesini sağlıyoruz. Umut Kreş'te şefkat ilk önceliğimizdir.", "bg-teal-soft"],
  ["🔍", "Güven ve Şeffaflık", "Açık iletişimin güven oluşturduğuna inanıyoruz. Ebeveynler, çocuklarının günlük yaşamından haberdar edilir, sürece dahil edilir ve kendilerine güven duyarlar.", "bg-pink-soft"],
  ["👥", "Önce Topluluk", "Çocukların desteklendiği bir topluluk oluşturmak için ebeveynler ve bakıcılarla el ele çalışıyoruz.", "bg-sun-soft"],
  ["🌍", "Her Çocuk Aittir", "Çeşitliliği kutluyoruz ve çocuklara saygı, adalet ve anlayış öğretiyoruz. Umut Kreş'te her çocuk sevgiyle karşılanır.", "bg-leaf-soft"],
];

const TextCard = ({ color, title, children }) => (
  <Card color={color}>
    <div className="p-4">
      <h3 className="text-[26px]">{title}</h3>
      <p className="mt-3 leading-7 text-ink/75">{children}</p>
    </div>
  </Card>
);

export default function About() {
  return (
    <>
      <PageHero crumb="Hakkımızda" title="Umut Kreş Hakkında" />

      {/* Mozaik */}
      <section className="container-page py-20">
        <div className="grid gap-5 md:grid-cols-[1fr_1.07fr_1fr]">
          <div className="flex flex-col gap-5">
            <Card color="pink" dashed className="flex flex-1">
              <Img src="/images/about-1.jpg" alt="Masada etkinlik yapan çocuklar" w={600} h={500} className="min-h-[240px] w-full rounded-2xl object-cover" />
            </Card>
            <TextCard color="sun" title="Vizyonumuz">Geleceği şekillendiren, güvenilir ve ilham veren bir erken çocukluk eğitimi merkezi olmak.</TextCard>
          </div>
          <Card color="leaf" className="flex">
            <Img src="/images/about-2.jpg" alt="Blok oyunu oynayan çocuklar" w={600} h={800} className="min-h-[320px] w-full rounded-2xl object-cover" />
          </Card>
          <div className="flex flex-col gap-5">
            <TextCard color="teal" title="Misyonumuz">Çocukları temel yaşam becerileri, özgüven ve tükenmez bir öğrenme sevgisiyle donatmayı amaçlıyoruz.</TextCard>
            <Card color="pink" dashed className="flex flex-1">
              <Img src="/images/about-3.jpg" alt="El işi yapan çocuklar" w={600} h={500} className="min-h-[240px] w-full rounded-2xl object-cover" />
            </Card>
          </div>
        </div>

        {/* Uzmanlar */}
        <div className="mt-20 grid items-center gap-12 md:grid-cols-[1fr_1.05fr]">
          <Card color="pink">
            <Img src="/images/about-experts.jpg" alt="Oyun oynayan minikler" w={600} h={560} className="h-[420px] w-full rounded-2xl object-cover md:h-[480px]" />
          </Card>
          <div>
            <h2 className="text-4xl leading-[1.1] md:text-[56px]">Çocuk ve Anaokulu Konusunda Güvenilir Uzmanlarınız</h2>
            <p className="mt-8 max-w-[520px] text-[17px] leading-8 text-ink/75">
              Umut Kreş'te; güvenli, neşeli ve yaratıcı erken öğrenme deneyimleriyle meraklı zihinleri besliyoruz. İlgili eğitimcilerimiz ve oyun temelli müfredatımızla çocuklarınızın yanındayız.
            </p>
            <div className="mt-14 grid gap-8 sm:grid-cols-2">
              {[["👶", "Güvenli tesisler, ilgili öğretmenler ve gelişimlerini destekleyen bir yaklaşımla her çocuğun esenliğini ön planda tutuyoruz."],
                ["🎨", "Etkinliklerimiz, duygusal desteği sağlamak için eğlenceli aktiviteleri, yaratıcılığı ve erken çocukluk eğitim becerilerini bir araya getiriyor."]].map(([i, t]) => (
                <div key={i}><span className="inline-block text-6xl transition-transform duration-300 hover:scale-110 hover:-rotate-6">{i}</span><p className="mt-6 leading-7 text-ink/75">{t}</p></div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24"><StatsRow /></div>
      </section>

      {/* Değerler */}
      <Wave color="#FFF6EC" position="top" />
      <section className="bg-cream pb-24 pt-16">
        <div className="container-page">
          <div className="text-center">
            <h2 className="text-4xl md:text-[56px]">Temel Değerlerimiz</h2>
            <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-8 text-ink/75">
              Umut Kreş'te yaptığımız her şeye değerlerimiz yön verir. Çocuklara nasıl eğitim verdiğimiz ve onlarla nasıl ilgilendiğimizden, ebeveynlerle nasıl iş birliği yaptığımıza kadar her alanda bu ilkeler esas alınır.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {values.map(([i, t, d, bg]) => (
              <article key={t} className="group flex items-center gap-6 rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className={`grid h-40 w-40 shrink-0 place-items-center rounded-xl text-7xl transition-transform duration-300 group-hover:rotate-3 ${bg}`}>{i}</span>
                <div><h3 className="text-[26px]">{t}</h3><p className="mt-4 leading-7 text-ink/75">{d}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}