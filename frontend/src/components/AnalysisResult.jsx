import ResultSection from "./ResultSection";

export default function AnalysisResult({ result }) {
  if (!result) return null;

  const {
    strengths = [],
    weaknesses = [],
    fit_comment = "No summary comment was returned.",
  } = result;

  return (
    <div className="mt-8 space-y-6">
      {/* Overall comment */}
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
        <p className="text-xs uppercase font-semibold text-blue-700 tracking-wide mb-1">
          Overall fit
        </p>
        <p className="text-sm text-slate-800 leading-relaxed">{fit_comment}</p>
      </div>

      {/* Two-column layout for strengths/weaknesses */}
      <div className="grid gap-6 md:grid-cols-2">
        <ResultSection
          title="Strengths"
          items={strengths}
          tone="positive"
          emptyText="No strengths detected for this role."
        />
        <ResultSection
          title="Weaknesses"
          items={weaknesses}
          tone="negative"
          emptyText="No weaknesses detected 🎉"
        />
      </div>

      {/* (optional) raw JSON for debugging */}
      {/* <pre className="bg-slate-900 text-slate-100 text-xs p-4 rounded-lg overflow-x-auto">
        {JSON.stringify(result, null, 2)}
      </pre> */}
    </div>
  );
}
