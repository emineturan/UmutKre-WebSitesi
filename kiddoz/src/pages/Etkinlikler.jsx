import PageHero from "../components/PageHero.jsx";
import CtaSection from "../components/CtaSection.jsx";
import Eyebrow from "../components/Eyebrow.jsx";

// Ekran görüntündeki activites klasörü ve .jpeg uzantılarına tam uyumlu etkinlik verileri
const activitiesList = [
  {
    title: "Çay Toplama Şenliği",
    age: "Tüm Yaş Grupları",
    color: "border-pink",
    badgeBg: "bg-pink text-white",
    img: "/images/activites/etkinlik-1.jpeg",
    description:
      "Rize’mizin yeşil mirasını minik ellerle topluyoruz! Kültürümüzü yaşatırken doğayla iç içe çay toplama deneyimi yaşıyor, emeğin ve doğanın güzelliğini keşfediyoruz."
  },
  {
    title: "İtfaiye Günü",
    age: "Tüm Yaş Grupları",
    color: "border-teal",
    badgeBg: "bg-teal text-white",
    img: "/images/activites/etkinik-2.jpeg",
    description:
      "Cesur itfaiyecilerimizden güvenliğin önemini öğreniyoruz! Yangın güvenliği ve yardımlaşma konularında farkındalık kazanırken eğlenceli drama çalışmalarıyla itfaiyecilik mesleğini keşfediyoruz."
  },
  {
    title: "Deney Zamanı",
    age: "Tüm Yaş Grupları",
    color: "border-sun",
    badgeBg: "bg-sun text-ink",
    img: "/images/activites/etkinik-3.jpeg",
    description:
      "Minik bilim insanları iş başında! Renkli ve güvenli malzemelerle yaptığımız basit deneylerle merak duygumuzu besliyor, keşfederek öğrenmenin heyecanını yaşıyoruz."
  },
  {
    title: "Üzüm Toplama Aktivitesi",
    age: "Tüm Yaş Grupları",
    color: "border-leaf",
    badgeBg: "bg-leaf text-white",
    img: "/images/activites/etkinik-4.jpeg",
    description:
      "Bağlarımızdan bereket topluyoruz! Çocuklarımız dalından üzüm toplamanın keyfini çıkarırken dokunsal algılarını geliştiriyor ve doğanın ikramlarını yakından tanıyor."
  },
  {
    title: "Yanardağ Deneyi",
    age: "Tüm Yaş Grupları",
    color: "border-pink",
    badgeBg: "bg-pink text-white",
    img: "/images/activites/etkinik-17.jpeg",
    description:
      "Köpüren lavlar ve meraklı gözler! Yanardağ deneyi ile bilim dünyasına heyecanlı bir yolculuk yapıyor, sebep-sonuç ilişkilerini görsel ve eğlenceli bir şekilde gözlemliyoruz."
  },
  {
    title: "Sağ ve Sol Beyin Egzersizleri",
    age: "Tüm Yaş Grupları",
    color: "border-teal",
    badgeBg: "bg-teal text-white",
    img: "/images/activites/etkinik-6.jpeg",
    description:
      "Odaklanma ve koordinasyonu eğlenceye dönüştürüyoruz! İki elini aynı anda kullanma ve simetrik çizim egzersizleriyle çocuklarımızın zihinsel ve motor beceri gelişimini destekliyoruz."
  },
  {
    title: "Pizza Şenliği",
    age: "Tüm Yaş Grupları",
    color: "border-sun",
    badgeBg: "bg-pink text-white",
    img: "/images/activites/etkinik-12.jpeg",
    description:
      "Minik şefler mutfakta! Kendi pizzalarını diledikleri malzemelerle hazırlayan çocuklarımız, hem el becerilerini geliştiriyor hem de kendi yaptıkları lezzetleri afiyetle yiyor."
  },
  {
    title: "Çömlek Atölyesi",
    age: "Tüm Yaş Grupları",
    color: "border-teal",
    badgeBg: "bg-pink text-white",
    img: "/images/activites/etkinik-13.jpeg",
    description:
      "Çamura dokunan minik eller hayallerini şekillendiriyor! Çömlek çarkı ve doğal kil ile tanışan çocuklarımız, ince motor becerilerini geliştirirken geleneksel bir sanatı deneyimliyor."
  },
  {
    title: "19 Mayıs Atatürk'ü Anma Günü",
    age: "Tüm Yaş Grupları",
    color: "border-pink",
    badgeBg: "bg-pink text-white",
    img: "/images/activites/etkinik-14.jpeg",
    description:
      "Milli mücadele ruhunu ve sporun coşkusunu minik kalplerimizde hissediyoruz! Atatürk’ün çocuklara ve gençlere armağan ettiği bu özel günü yarışmalar, şarkılar ve gösterilerle gururla kutluyoruz."
  },
  {
    title: "Karpuz Şenliği",
    age: "Tüm Yaş Grupları",
    color: "border-pink",
    badgeBg: "bg-pink text-white",
    img: "/images/activites/etkinik-18.jpeg",
    description:
      "Yazın en serinletici ve tatlı eğlencesi! Kırmızı dilimler eşliğinde bahçede renkli oyunlar oynuyor, yaz mevsiminin gelişini neşeyle kutluyoruz."
  },
  {
    title: "Polis Haftası",
    age: "Tüm Yaş Grupları",
    color: "border-leaf",
    badgeBg: "bg-pink text-white",
    img: "/images/activites/etkinik-19.jpeg",
    description:
      "Boyama, kil/çamur çalışmaları, kesme-yapıştırma ve geri dönüşüm projeleriyle miniklerimizin hayal gücünü ve ince motor becerilerini geliştiriyoruz."
  },
  {
    title: "Hoşgeldin Bahar",
    age: "Tüm Yaş Grupları",
    color: "border-sun",
    badgeBg: "bg-pink text-white",
    img: "/images/activites/etkinik-20.jpeg",
    description:"Güvenliğimizi sağlayan kahraman polislerimizi yakından tanıyoruz! Toplum sevgisini ve güven hissini pekiştirmek amacıyla Polis Haftası'nda meslek bilincini eğlenceli etkinliklerle öğreniyoruz."
  }
];

export default function Activities() {
  return (
    <>
      <PageHero crumb="Etkinlikler" title="Etkinliklerimiz" />

      <section className="container-page pb-24 pt-12">
        <div className="mb-12 text-center">
          <Eyebrow>Umut Kreş'te Gün Nasıl Geçer?</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold text-ink md:text-5xl">
            Eğlenceli ve Öğretici Etkinlik Dünyamız
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {activitiesList.map((item, index) => (
            <article
              key={index}
              className={`group overflow-hidden rounded-card border-[3px] bg-cream p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(26,21,48,.10)] ${item.color}`}
            >
              {/* Görsel Çerçevesi */}
              <div className="relative overflow-hidden rounded-2xl bg-white">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // Bulunamama durumunda yedek kontroller
                    if (!e.target.dataset.tried) {
                      e.target.dataset.tried = "true";
                      e.target.src = item.img.replace("etkinik", "etkinlik");
                    }
                  }}
                />
                <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${item.badgeBg}`}>
                  {item.age}
                </span>
              </div>

              {/* İçerik */}
              <div className="mt-4 p-2 text-left">
                <h3 className="text-2xl font-bold text-ink">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}