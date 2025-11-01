import { useState } from "react";
import FileUpload from "./components/FileUpload";
import JobDescriptionInput from "./components/JobDescriptionInput";

export default function App() {
  const [jobDescription, setJobDescription] = useState("");
  const [toast, setToast] = useState(null);

  const handleSuccess = (msg) => {
    setToast({ type: "success", message: msg });
    setTimeout(() => setToast(null), 3500);
  };

  const handleError = (msg) => {
    setToast({ type: "error", message: msg });
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-5xl mx-auto px-4">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Resume ↔ Job Description Analyzer
          </h1>
          <p className="text-slate-600 mt-1 text-sm">
            Upload a PDF resume and provide the target job description. We’ll show strengths, gaps, and a fit comment.
          </p>
        </header>

        {/* Toast / message */}
        {toast && (
          <div
            className={`mb-6 rounded-lg px-4 py-3 text-sm ${
              toast.type === "success"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            {toast.message}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: Job Description text */}
          <JobDescriptionInput
            value={jobDescription}
            onChange={setJobDescription}
          />

          {/* Right: File upload + results */}
          <FileUpload
            jobDescription={jobDescription}
            onUploadSuccess={handleSuccess}
            onError={handleError}
          />
        </div>
      </div>
    </div>
  );
}
