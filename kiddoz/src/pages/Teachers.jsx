import PageHero from "../components/PageHero.jsx";
import CtaSection from "../components/CtaSection.jsx";
import { teachers } from "../data/homeData.js";

const border = {
  pink: "border-pink",
  sun: "border-sun",
  teal: "border-teal",
  leaf: "border-leaf"
};

export default function Teachers() {
  return (
    <>
      <PageHero crumb="Öğretmenlerimiz" title="Öğretmenlerimiz" />

      <section className="container-page pb-24 pt-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teachers.map(([name, role, c], i) => (
            <article
              key={name}
              className={`group rounded-card border-[3px] bg-cream p-4 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(26,21,48,.10)] ${border[c]}`}
            >
              <div className="overflow-hidden rounded-2xl bg-white">
                <img
                  src={`/images/teachers/t${i + 1}.jpeg`}
                  alt={name}
                  className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // Alternatif olarak .jpg veya düz klasör kontrolü
                    if (!e.target.dataset.tried) {
                      e.target.dataset.tried = "true";
                      e.target.src = `/images/teachers/t${i + 1}.jpg`;
                    }
                  }}
                />
              </div>
              <div className={`mt-3 border-t-2 border-dashed pt-5 ${border[c]}`}>
                <h3 className="text-2xl font-bold">{name}</h3>
                <p className="mb-3 mt-2 text-ink/75">{role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}