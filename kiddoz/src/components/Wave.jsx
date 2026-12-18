// Scalloped (bulut) kenar. position: "top" | "bottom"; color: bitişik section rengi
export default function Wave({ color = "#FFF6EC", position = "top", className = "" }) {
  const m = "radial-gradient(circle at 50% 0, #0000 0 12px, #000 13px) 0 0/50px 26px repeat-x";
  return (
    <div aria-hidden className={`h-[26px] w-full ${position === "bottom" ? "rotate-180" : ""} ${className}`}
      style={{ backgroundColor: color, WebkitMask: m, mask: m }} />
  );
}
