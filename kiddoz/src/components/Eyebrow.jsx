export default function Eyebrow({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 font-hand text-[22px] text-pink ${className}`}>
      <span className="text-xl">🧸</span>{children}
    </span>
  );
}
