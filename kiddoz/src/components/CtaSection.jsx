import Button from "./Button.jsx";
import Eyebrow from "./Eyebrow.jsx";
import Wave from "./Wave.jsx";
import { Spiral } from "./Doodles.jsx";

const frames = [
  {
    src: "/images/cta/cta-1.jpg",
    alt: "Resim yapan çocuklar",
    w: 300,
    h: 260,
    box: "left-0 top-10 w-[185px]",
    rot: "-6deg",
    delay: "0s",
    anim: "animate-float-slow",
    border: "border-pink",
    ratio: "aspect-[1/.9]",
    pin: "-top-5 right-2",
    hue: ""
  },
  {
    src: "/images/cta/cta-2.jpg",
    alt: "Kitap okuyan çocuk",
    w: 300,
    h: 300,
    box: "bottom-6 left-16 w-[185px]",
    rot: "6deg",
    delay: "1s",
    anim: "animate-float",
    border: "border-sun",
    ratio: "aspect-square",
    pin: "-top-4 -right-4",
    hue: "hue-rotate-[260deg]"
  },
  {
    src: "/images/cta/cta-3.jpg",
    alt: "Etkinlik yapan kız çocuğu",
    w: 340,
    h: 320,
    box: "right-0 top-28 w-[270px]",
    rot: "3deg",
    delay: ".5s",
    anim: "animate-float-slow",
    border: "border-teal",
    ratio: "aspect-[1/1.05]",
    pin: "-top-5 right-6",
    hue: "hue-rotate-[170deg]"
  }
];

export default function CtaSection() {
  return (
    <section className="bg-white">
      <Wave color="#FFF6EC" position="top" />
      <div className="relative overflow-hidden bg-cream">
        <div className="container-page relative py-32 text-center md:py-44">
          <Eyebrow>Umut Kreş'e Katılın</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl leading-[1.2] md:text-[56px]">
            Çocuğunuzun Parlak Geleceğine Bugün Başlayın
          </h2>
          <Button to="/iletisim" className="mt-10">
            Çocuğunuzu Kaydedin
          </Button>

          {frames.map((f) => (
            <div
              key={f.src}
              className={`${f.anim} absolute hidden md:block ${f.box}`}
              style={{ "--r": f.rot, animationDelay: f.delay }}
            >
              <span className={`absolute z-10 text-4xl drop-shadow ${f.hue} ${f.pin}`}>
                📌
              </span>
              <div className={`overflow-hidden rounded-3xl border-[5px] bg-white ${f.border} ${f.ratio}`}>
                <img
                  src={f.src}
                  alt={f.alt}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    if (!e.target.dataset.tried) {
                      e.target.dataset.tried = "true";
                      e.target.src = f.src.replace(".jpg", ".png");
                    }
                  }}
                />
              </div>
            </div>
          ))}

          <Spiral className="animate-float absolute right-0 top-4 hidden w-[140px] md:block" />
        </div>
      </div>
    </section>
  );
}