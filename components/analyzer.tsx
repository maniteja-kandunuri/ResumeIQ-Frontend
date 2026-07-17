"use client";

import axios from "axios";
import { useCallback, useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  X,
  Briefcase,
  Sparkles,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "analyzing" | "done";

type AnalysisResult = {
  atsScore: number;
  matchPercentage: number;
  strongSkills: string[];
  missingSkills: string[];
  suggestions: string[];
  interviewQuestions: string[];
};

export function Analyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) return;
    const selected = files[0];
    if (selected.type !== "application/pdf") {
      setError("Please upload a PDF file.");
      return;
    }
    setError(null);
    setFile(selected);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles],
  );

  const canAnalyze = file !== null && jobDescription.trim().length > 20;

  const runAnalysis = async () => {
    if (!canAnalyze || !file) return;

    try {
      setStatus("analyzing");

      const formData = new FormData();

      formData.append("resume", file);

      formData.append("jobDescription", jobDescription);

      const response = await axios.post(
        "https://resumeiq-production-7e8b.up.railway.app/api/analyze",

        formData,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      setResult(response.data);

      setStatus("done");
    } catch (error) {
      console.error(error);

      alert("Unable to connect to backend.");

      setStatus("idle");
    }
  };

  const reset = () => {
    setFile(null);
    setJobDescription("");
    setStatus("idle");
    setResult(null);
    setError(null);
  };

  return (
    <section id="analyze" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Score your resume in seconds
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">
            Drop in your resume and the job you want. ResumeIQ does the rest.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Upload card */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Upload your resume
              </h3>
            </div>

            {!file ? (
              <div
                role="button"
                tabIndex={0}
                aria-label="Upload a PDF resume by clicking or dragging a file"
                onClick={() => inputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    inputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                className={cn(
                  "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors",
                  isDragging
                    ? "border-primary bg-primary/5"
                    : "border-border bg-muted/40 hover:border-primary/50 hover:bg-primary/5",
                )}
              >
                <span
                  className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-2xl transition-colors",
                    isDragging
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary/10 text-primary",
                  )}
                >
                  <UploadCloud className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="mt-4 font-medium text-foreground">
                  Drag &amp; drop your PDF here
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  or click to browse — PDF up to 10MB
                </p>
                <input
                  ref={inputRef}
                  type="file"
                  accept="application/pdf"
                  className="sr-only"
                  onChange={(e) => handleFiles(e.target.files)}
                />
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-2xl border border-primary/30 bg-primary/5 px-4 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">
                      {file.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024).toFixed(0)} KB · PDF
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  aria-label="Remove file"
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}

            {error ? (
              <p className="mt-3 flex items-center gap-1.5 text-sm text-destructive">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                {error}
              </p>
            ) : null}
          </div>

          {/* Job description card */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Paste the job description
              </h3>
            </div>
            <label htmlFor="jd" className="sr-only">
              Job description
            </label>
            <textarea
              id="jd"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the full job description here, including responsibilities and required skills…"
              className="h-[212px] w-full resize-none rounded-2xl border border-border bg-muted/40 p-4 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:bg-background focus:ring-2 focus:ring-primary/20"
            />
            <p className="mt-2 text-right text-xs text-muted-foreground">
              {jobDescription.trim().length} characters
            </p>
          </div>
        </div>

        {/* Action bar */}
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            onClick={runAnalysis}
            disabled={!canAnalyze || status === "analyzing"}
            className="w-full min-w-56 sm:w-auto"
          >
            {status === "analyzing" ? (
              <>
                <Loader2
                  className="mr-1 h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
                Analyzing…
              </>
            ) : (
              <>
                <Sparkles className="mr-1 h-4 w-4" aria-hidden="true" />
                Analyze match
              </>
            )}
          </Button>
          {status === "done" ? (
            <Button
              size="lg"
              variant="outline"
              onClick={reset}
              className="w-full sm:w-auto"
            >
              Start over
            </Button>
          ) : null}
        </div>
        {!canAnalyze && status === "idle" ? (
          <p className="mt-3 text-center text-sm text-muted-foreground">
            Add a PDF resume and a job description to enable analysis.
          </p>
        ) : null}

        {/* Loading + Results */}
        {status === "analyzing" ? <LoadingState /> : null}
        {status === "done" && result ? <Results result={result} /> : null}
      </div>
    </section>
  );
}

const LOADING_STEPS = [
  "Parsing resume structure…",
  "Extracting job requirements…",
  "Matching keywords & skills…",
  "Scoring ATS compatibility…",
];

function LoadingState() {
  return (
    <div className="mt-8 rounded-3xl border border-border bg-card p-8 shadow-sm">
      <div className="flex flex-col items-center text-center">
        <span className="relative flex h-16 w-16 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />
          </span>
        </span>
        <p className="mt-5 font-display text-lg font-semibold text-foreground">
          Running deep analysis
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          This usually takes a few seconds.
        </p>

        <ul className="mt-6 w-full max-w-md space-y-2 text-left">
          {LOADING_STEPS.map((step, i) => (
            <li
              key={step}
              className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 px-4 py-3"
              style={{
                animation: `pulse 1.6s ease-in-out ${i * 0.35}s infinite`,
              }}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <span className="text-sm text-foreground">{step}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Results({ result }: { result: AnalysisResult }) {
  const scoreColor =
    result.atsScore >= 80
      ? "text-primary"
      : result.atsScore >= 65
        ? "text-chart-2"
        : "text-destructive";

  return (
    <div className="mt-8 space-y-6">
      {/* ATS Score */}
      <div className="rounded-3xl border border-border bg-card p-8 shadow-sm text-center">
        <h2 className="text-2xl font-bold mb-6">ATS Resume Score</h2>

        <div className="relative flex justify-center">
          <svg className="h-40 w-40 -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              className="text-muted"
            />

            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 52}
              strokeDashoffset={2 * Math.PI * 52 * (1 - result.atsScore / 100)}
              className="text-primary"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={cn("text-4xl font-bold", scoreColor)}>
              {result.atsScore}%
            </span>

            <span className="text-sm text-muted-foreground">Match Score</span>
          </div>
        </div>
      </div>

      {/* Skills */}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Strong Skills */}

        <div className="rounded-3xl border bg-card p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-4">✅ Strong Skills</h3>

          <div className="space-y-2">
            {(result.strongSkills ?? []).map((skill, index) => (
              <div
                key={`${skill}-${index}`}
                className="rounded-xl border border-green-500/30 bg-green-900/40 px-4 py-3 text-green-100"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Missing Skills */}

        <div className="rounded-3xl border bg-card p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-4">❌ Missing Skills</h3>

          <div className="space-y-2">
            {(result.missingSkills ?? []).map((skill) => (
              <div className="rounded-xl border border-red-500/30 bg-red-900/40 px-4 py-3 text-red-100 font-medium">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suggestions */}

      <div className="rounded-3xl border bg-card p-6 shadow-sm">
        <h3 className="text-xl font-semibold mb-4">💡 Suggestions</h3>

        <ol className="space-y-3">
          {(result.suggestions ?? []).map((s, i) => (
            <li key={s}>
              <strong>{i + 1}.</strong> {s}
            </li>
          ))}
        </ol>
      </div>

      {/* Interview Questions */}

      <div className="rounded-3xl border bg-card p-6 shadow-sm">
        <h3 className="text-xl font-semibold mb-4">🎤 Interview Questions</h3>

        <ol className="space-y-3">
          {(result.interviewQuestions ?? []).map((q, i) => (
            <li key={q}>
              <strong>{i + 1}.</strong> {q}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
