import { useEffect, useMemo, useState } from "react";
import JobDescriptionInput from "../components/JobDescriptionInput";
import ResumeUploader from "../components/ResumeUploader";
import RunButton from "../components/RunButton";
import ResultsTable from "../components/ResultsTable";
import CandidateDetailsModal from "../components/CandidateDetailsModal";

/** @type {string[]} */
const SAMPLE_SKILLS = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "SQL",
  "FastAPI",
  "NLP",
  "Docker",
  "AWS",
  "ML",
];

function hashToScore(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return Math.min(0.99, Math.max(0.6, 0.6 + ((h % 380) / 1000)));
}

function pickSkills(seed, count) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 33 + seed.charCodeAt(i)) >>> 0;

  const skills = [...SAMPLE_SKILLS];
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
  const [uploadErrors, setUploadErrors] = useState([]);
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [selected, setSelected] = useState(null);

  const jdValid = jobDescription.trim().length > 0;
  const canRun = jdValid && files.length > 0 && status !== "running";

  useEffect(() => {
    if (status === "running") return;
    if (!jdValid && files.length === 0) setStatus("idle");
    else if (results.length > 0) setStatus("done");
    else setStatus("ready");
  }, [jdValid, files.length, results.length, status]);

  function onFilesChange(next, errors) {
    setFiles(next);
    setUploadErrors(errors);
    setResults([]);
    setSelected(null);
  }

  async function onRun() {
    if (!canRun) return;

    try {
      setStatus("running");
      setStatusMessage("Screening resumes...");
      await new Promise((r) => setTimeout(r, 700));

      const rows = files.map((f) => ({
        rank: 0,
        filename: f.name,
        score: hashToScore(f.name),
        matchedSkills: pickSkills(f.name + "m", 4),
        missingSkills: pickSkills(f.name + "x", 3),
        notes: "Mock result. Backend will populate later.",
      }));

      rows.sort((a, b) => b.score - a.score);
      setResults(rows.map((r, i) => ({ ...r, rank: i + 1 })));
      setStatus("done");
      setStatusMessage("Done");
    } catch {
      setStatus("error");
      setStatusMessage("Something went wrong");
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/60">
        <div className="mx-auto max-w-6xl px-4 py-5">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-xl font-semibold">Resume Screening</h1>
              <p className="text-sm text-slate-400">
                Stage 1 — frontend skeleton (mock data)
              </p>
            </div>
            <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs">
              {status}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <section className="card">
            <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
            {!jdValid && (
              <p className="mt-2 text-xs text-amber-300">
                Job Description is required.
              </p>
            )}
          </section>

          <section className="card">
            <ResumeUploader
              files={files}
              onFilesChange={onFilesChange}
              maxFiles={20}
              maxBytes={10 * 1024 * 1024}
              disabled={status === "running"}
            />

            {uploadErrors.length > 0 && (
              <div className="mt-3 rounded-xl border border-rose-800 bg-rose-950/40 p-3 text-xs">
                {uploadErrors.map((e, i) => (
                  <div key={i}>
                    <strong>{e.filename}</strong>: {e.message}
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="card">
            <RunButton onClick={onRun} disabled={!canRun} loading={status === "running"} />
            <p className="mt-3 text-xs text-slate-500">
              Privacy-by-design: resumes processed locally (Stage 1).
            </p>
          </section>
        </div>

        <section className="card">
          <ResultsTable results={results} onViewDetails={setSelected} />
        </section>
      </main>

      <CandidateDetailsModal
        open={!!selected}
        result={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
