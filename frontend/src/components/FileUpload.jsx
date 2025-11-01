import { useState } from "react";
import AnalysisResult from "./AnalysisResult";

export default function FileUpload({
  jobDescription,
  onUploadSuccess,
  onError,
}) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
    } else {
      onError?.("Please select a PDF file");
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      onError?.("Please select a file first");
      return;
    }

    if (!jobDescription || jobDescription.trim().length === 0) {
      onError?.("Please paste the job description first");
      return;
    }

    setUploading(true);
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jobDescription);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/analyzer/upload_data",
        {
          method: "POST",
          body: formData,
        }
      );

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const msg = payload?.error || payload?.detail || "Upload failed";
        throw new Error(msg);
      }

      setAnalysisResult(payload);
      onUploadSuccess?.("Analysis completed successfully!");
    } catch (err) {
      onError?.(`Failed to upload file: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="w-full p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">
        Upload resume
      </h2>

      <label className="block mb-4">
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="hidden"
        />
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 border border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-slate-400 transition">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-slate-800">
              {file ? file.name : "Choose a PDF file"}
            </span>
            <span className="text-xs text-slate-500">PDF only</span>
          </div>
          <span className="inline-flex px-3 py-1 text-xs font-medium bg-white border border-slate-200 rounded-md">
            Browse
          </span>
        </div>
      </label>

      <button
        onClick={handleUpload}
        disabled={!file || uploading}
        className={`w-full py-2.5 rounded-lg text-sm font-semibold transition ${
          !file || uploading
            ? "bg-slate-200 text-slate-500 cursor-not-allowed"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        {uploading ? "Uploading & analyzing..." : "Upload & analyze"}
      </button>

      {/* Show a tiny hint if JD is empty */}
      {!jobDescription && (
        <p className="mt-3 text-xs text-amber-600 bg-amber-50 border border-amber-100 rounded-md px-3 py-2">
          You haven’t entered a job description. Please add it on the left.
        </p>
      )}

      <AnalysisResult result={analysisResult} />
    </div>
  );
}
