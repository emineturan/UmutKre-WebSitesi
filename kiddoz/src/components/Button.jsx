import { Link } from "react-router-dom";

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function Button({ to = "/", children, arrow = true, size = "lg", className = "", as = "link", ...rest }) {
  const pad = size === "lg" ? "px-8 py-5 text-lg" : "px-7 py-4 text-base";
  const cls = `group inline-flex items-center gap-2 rounded-pill bg-pink font-extrabold text-white shadow-[0_6px_14px_rgba(247,63,126,.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#e22d6b] hover:shadow-[0_16px_28px_rgba(247,63,126,.40)] active:translate-y-0 active:shadow-[0_4px_10px_rgba(247,63,126,.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${pad} ${className}`;
  if (as === "button") return <button className={cls} {...rest}>{children}{arrow && <Arrow />}</button>;
  return <Link to={to} className={cls} {...rest}>{children}{arrow && <Arrow />}</Link>;
}