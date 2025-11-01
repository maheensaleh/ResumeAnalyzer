import Pill from "./Pill";

export default function ResultSection({
  title,
  items = [],
  tone = "neutral",
  emptyText = "Nothing here.",
}) {
  const colorClasses =
    tone === "positive"
      ? "bg-emerald-50 border-emerald-100"
      : tone === "negative"
      ? "bg-rose-50 border-rose-100"
      : "bg-slate-50 border-slate-100";

  return (
    <div className={`rounded-lg border ${colorClasses} p-4 h-full`}>
      <h3 className="text-sm font-semibold text-slate-900 mb-3">{title}</h3>

      {items.length === 0 ? (
        <p className="text-xs text-slate-500">{emptyText}</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-2 items-start">
              <Pill tone={tone}>{idx + 1}</Pill>
              <p className="text-sm text-slate-800 leading-snug">{item}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
