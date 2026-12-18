import Eyebrow from "./Eyebrow.jsx";
export default function PageHeader({ eyebrow, title, note }) {
  return (
    <section className="bg-cream pt-48 pb-32 text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-4 text-5xl md:text-6xl">{title}</h1>
      {note && <p className="mx-auto mt-4 max-w-md text-ink/70">{note}</p>}
    </section>
  );
}
