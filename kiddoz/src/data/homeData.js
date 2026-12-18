const p = (s, w = 600, h = 400) => `https://picsum.photos/seed/umutkres-${s}/${w}/${h}`;

export const stats = [
  ["🌱", "10+", "Yıllık Deneyim"],
  ["😊", "500+", "Mutlu Minik Öğrenci"],
  ["👩‍🏫", "50+", "Uzman Eğitimci"],
  ["🎨", "200+", "Öğrenme Etkinliği"],
];

// Ana sayfadaki "Etkinlikler ve Sınıflar" kartları
export const etkinlikler = [
  {
    icon: "👶",
    name: "Çay Toplama Şenliği",
    age: "Tüm Yaş Grupları",
    color: "pink",
    bg: "bg-[#FFF3F3]",
    img: "/images/activites/etkinlik-1.jpeg",
    text: "Rize’mizin yeşil mirasını minik ellerle topluyoruz! Kültürümüzü yaşatırken doğayla iç içe çay toplama deneyimi yaşıyor, emeğin ve doğanın güzelliğini keşfediyoruz."
  },
  {
    icon: "🧒",
    name: "İtfaiye Günü",
    age: "Tüm Yaş Grupları",
    color: "teal",
    bg: "bg-[#F1FAFC]",
    img: "/images/activites/etkinik-2.jpeg",
    text: "Cesur itfaiyecilerimizden güvenliğin önemini öğreniyoruz! Yangın güvenliği ve yardımlaşma konularında farkındalık kazanırken eğlenceli drama çalışmalarıyla itfaiyecilik mesleğini keşfediyoruz."
  },
  {
    icon: "🎒",
    name: "Deney Zamanı",
    age: "Tüm Yaş Grupları",
    color: "sun",
    bg: "bg-[#FFF8E6]",
    img: "/images/activites/etkinik-3.jpeg",
    text: "Minik bilim insanları iş başında! Renkli ve güvenli malzemelerle yaptığımız basit deneylerle merak duygumuzu besliyor, keşfederek öğrenmenin heyecanını yaşıyoruz."
  },
];

export const why = [
  ["🎯", "Bakım ve Gelişim", "Her çocuğun duygusal, sosyal, fiziksel ve bilişsel gelişimini bir bütün olarak destekliyoruz.", "bg-pink-soft", "bg-pink"],
  ["🎓", "Eğitimde Kalite", "Öğrenme etkinliklerimiz, erken çocukluk gelişimini destekleyecek şekilde özenle hazırlanır.", "bg-sun-soft", "bg-sun"],
  ["🎨", "Zenginleştirici Etkinlikler", "Sanat ve müzikten hikâye anlatımına, uygulamalı oyuna kadar etkinliklerimiz yaratıcılığa ilham verir.", "bg-teal-soft", "bg-teal"],
  ["🏫", "Güvenli Ortam ve Destek", "Sınıflarımız ve oyun alanlarımız temiz, güvenli ve çocuk dostu olacak şekilde tasarlanmıştır.", "bg-leaf-soft", "bg-leaf"],
];

export const activities = [
  ["01", "🖍️", "Sanat ve El İşi", "Çizim, boyama ve uygulamalı el işleriyle yaratıcılığı, hayal gücünü ve ince motor becerileri geliştirir."],
  ["02", "🧮", "Hikâye Anlatımı ve Okuma", "Etkileyici hikâyeler ve okuma saatleriyle dil becerilerini, dinleme yetisini ve hayal gücünü güçlendirir."],
  ["03", "🎹", "Müzik ve Hareket", "Çocukları hareketli ve mutlu tutarken ritim, koordinasyon ve kendini ifade etme becerisini artırır."],
  ["04", "🧩", "Zeka Oyunları ve Bulmacalar", "Problem çözme, mantıksal düşünme ve odaklanmayı eğlenceli ve etkileşimli bir şekilde destekler."],
];

// Doğayla bütünleşme bölümü
export const natureCards = [
  ["🌻", "Bahçe Etkinlikleri", "Hafta boyunca bahçede oyun, gözlem ve keşif saatleri.", "bg-sun-soft"],
  ["🌱", "Tohum Ekimi", "Çocuklar kendi tohumlarını eker, sular ve büyümesini izler.", "bg-leaf-soft"],
  ["🦋", "Doğa Sevgisi", "Böcekleri, yaprakları ve mevsimleri tanıyarak doğaya saygıyı öğrenir.", "bg-teal-soft"],
];

export const seedSteps = [
  ["🌰", "Tohumu ek"],
  ["💧", "Suyunu ver"],
  ["🌱", "Filizlenmesini izle"],
  ["🌻", "Birlikte çiçek açsın"],
];

// Öğretmenler: [ad, unvan, renk]
export const teachers = [
  ["Ayten Akman", "Okul Müdürü", "pink"],
  ["Çiğdem Akman", "Başöğretmen", "sun"],
  ["Ayşe Demir", "Okul Öncesi Öğretmeni", "teal"],
  ["Fatma Şahin", "Sanat ve Yaratıcı Etkinlikler Öğretmeni", "leaf"],
  ["Zeynep Kaya", "Erken Çocukluk Eğitimcisi", "pink"],
  ["Elif Yıldız", "Doğa ve Bahçe Etkinlikleri Öğretmeni", "sun"],
];

export const gallery = [
  ["/images/gallery/g1.jpeg", "pink", true, "md:row-span-2", "h-72 md:h-full"],
  ["/images/gallery/g2.jpeg", "sun", false, "", "h-44"],
  ["/images/gallery/g3.jpeg", "teal", true, "md:col-span-2", "h-44"],
  ["/images/gallery/g4.jpeg", "leaf", true, "md:col-span-2", "h-56"],
  ["/images/gallery/g5.jpeg", "leaf", false, "md:row-span-2", "h-72 md:h-full"],
  ["/images/gallery/g6.jpeg", "teal", false, "", "h-44"],
  ["/images/gallery/g7.jpeg", "pink", false, "", "h-44"],
  ["/images/gallery/g8.jpeg", "sun", true, "", "h-44"],
];