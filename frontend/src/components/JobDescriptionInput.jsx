export default function JobDescriptionInput({ value, onChange }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit">
      <div className="flex items-center justify-between mb  -2">
        <h2 className="text-lg font-semibold text-slate-900">
          Job description
        </h2>
      </div>
      <p className="text-xs text-slate-500 mb-3">
        Paste the exact JD from LinkedIn / Indeed / internal posting. This is sent to the analyzer together with the resume.
      </p>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={10}
        className="w-full rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 px-3 py-2 text-sm text-slate-900 resize-y"
        placeholder="Senior Data Analyst role…
Responsibilities:
- ...
Requirements:
- ..."
      />

      <p className="text-[11px] text-slate-400 mt-2">
        Tip: better JD → more precise strengths/weaknesses.
      </p>
    </div>
  );
}
