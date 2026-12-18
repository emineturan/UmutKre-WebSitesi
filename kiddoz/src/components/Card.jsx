const colors = { pink: "border-pink", sun: "border-sun", teal: "border-teal", leaf: "border-leaf" };

export default function Card({ color = "pink", dashed = false, className = "", children }) {
  return (
    <div className={`rounded-card bg-white p-3 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(26,21,48,.10)] ${dashed ? "border-2 border-dashed" : "border-[3px]"} ${colors[color]} ${className}`}>
      {children}
    </div>
  );
}