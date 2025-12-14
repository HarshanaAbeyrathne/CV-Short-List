import { useMemo, useState } from "react";
import JobDescriptionInput from "../components/JobDescriptionInput";
import ResumeUploader from "../components/ResumeUploader";
import RunButton from "../components/RunButton";
import ResultsTable from "../components/ResultsTable";

function hashToScore(str) {
  // deterministic "random-ish" score from filename (0.60 - 0.99)
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  const normalized = (h % 400) / 1000; // 0.000 - 0.399
  return Math.min(0.99, Math.max(0.6, 0.6 + normalized));
}

const SAMPLE_SKILLS = [
  "React",
  "Node.js",
  "Python",
  "SQL",
  "ML",
  "NLP",
  "Docker",
  "AWS",
  "TypeScript",
  "FastAPI",
];

function pickSkills(seedStr, count) {
  let h = 0;
  for (let i = 0; i < seedStr.length; i++) h = (h * 33 + seedStr.charCodeAt(i)) >>> 0;

  const skills = [...SAMPLE_SKILLS];
  // simple shuffle based on hash
  for (let i = skills.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [skills[i], skills[j]] = [skills[j], skills[i]];
  }
  return skills.slice(0, count);
}

export default function ScreeningPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);

  const canRun = useMemo(() => files.length > 0, [files.length]);

  function onRun() {
    const rows = files.map((f) => {
      const score = hashToScore(f.name);
      const top = pickSkills(f.name + "top", 3);
      const missing = pickSkills(f.name + "missing", 2);
      return {
        filename: f.name,
        candidateName: f.name.replace(/\.[^/.]+$/, ""), // remove extension
        score,
        topMatchedSkills: top,
        missingSkills: missing,
      };
    });

    rows.sort((a, b) => b.score - a.score);

    setResults(
      rows.map((r, idx) => ({
        ...r,
        rank: idx + 1,
      }))
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* top bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-5">
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-semibold tracking-tight">
              Resume Screening (Stage 1)
            </h1>
            <p className="text-sm text-slate-400">
              Frontend-only mock screening — upload resumes, run, view ranked results.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: inputs */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <ResumeUploader files={files} onFilesChange={setFiles} />
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-sm font-medium">Run screening</h3>
                  <p className="text-xs text-slate-400">
                    Generates mock scores from filenames and sorts by score.
                  </p>
                </div>

                <RunButton onClick={onRun} disabled={!canRun} />
              </div>

              {!canRun && (
                <p className="mt-3 text-xs text-amber-300/90">
                  Upload at least one resume to enable screening.
                </p>
              )}
            </div>
          </div>

          {/* Right: results */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <ResultsTable results={results} />
          </div>
        </div>

        <footer className="mt-10 text-center text-xs text-slate-500">
          Stage 1 complete: frontend skeleton (mock data only)
        </footer>
      </main>
    </div>
  );
}
