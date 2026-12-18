import { Link } from "react-router-dom";
import CloudEdge from "./CloudEdge.jsx";

export default function PageHero({ crumb, title }) {
  return (
    <>
      <section className="doodle-bg pb-10 pt-[170px] text-center">
        <p className="text-[17px]">
          <Link to="/" className="text-ink hover:text-pink">Ana Sayfa</Link>
          <span className="mx-1 text-ink">|</span>
          <span className="text-pink">{crumb}</span>
        </p>
        <h1 className="mt-4 text-5xl md:text-[76px] md:leading-none">{title}</h1>
      </section>
      <CloudEdge />
    </>
  );
}