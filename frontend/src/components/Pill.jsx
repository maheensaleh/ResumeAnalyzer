export default function Pill({ children, tone = "neutral" }) {
  const base =
    "w-6 h-6 flex items-center justify-center text-xs font-semibold rounded-full shrink-0";
  const toneClass =
    tone === "positive"
      ? "bg-emerald-500/90 text-white"
      : tone === "negative"
      ? "bg-rose-500/90 text-white"
      : "bg-slate-300 text-slate-800";

  return <span className={`${base} ${toneClass}`}>{children}</span>;
}
