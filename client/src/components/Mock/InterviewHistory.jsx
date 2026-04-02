import { useState, useEffect } from "react";
import API from "../../API/api";

/* ── helpers ── */
const diffMeta = {
  easy:   { label: "Easy",   cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  medium: { label: "Medium", cls: "bg-amber-50 text-amber-700 border-amber-200" },
  hard:   { label: "Hard",   cls: "bg-red-50 text-red-700 border-red-200" },
};

const Pill = ({ label, cls }) => (
  <span className={`inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${cls}`}>
    {label}
  </span>
);

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const ScoreBar = ({ score }) => {
  if (score == null) return <span className="text-slate-400 text-sm">—</span>;
  const pct = Math.round((score / 10) * 100);
  const color = score >= 7 ? "#16a34a" : score >= 5 ? "#d97706" : "#dc2626";
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-semibold w-7" style={{ color }}>{score.toFixed(1)}</span>
      <div className="w-12 h-1 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
};

const StatCard = ({ label, value, sub }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-4">
    <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-2xl font-bold text-slate-900">{value}</p>
    <p className="text-[11px] text-slate-400 mt-0.5">{sub}</p>
  </div>
);

/* ── Main component ── */
export default function InterviewHistory() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [filter, setFilter]     = useState("all");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await API.get("/mock/history");
        setSessions(res.data);
      } catch {
        setError("Failed to load interview history.");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  /* filtered list */
  const filtered =
    filter === "completed"  ? sessions.filter((s) => s.completed) :
    filter === "incomplete" ? sessions.filter((s) => !s.completed) :
    sessions;

  /* stats */
  const completed = sessions.filter((s) => s.completed);
  const scores    = completed.map((s) => s.averageScore).filter(Boolean);
  const avg       = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : "—";
  const best      = scores.length ? Math.max(...scores).toFixed(1) : "—";

  /* ── render ── */
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-start justify-between mb-7 flex-wrap gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Interview history</h1>
            <p className="text-sm text-slate-500 mt-0.5">All your past mock sessions in one place</p>
          </div>
          {/* Filter pills */}
          <div className="flex items-center gap-2">
            {["all", "completed", "incomplete"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all capitalize ${
                  filter === f
                    ? "bg-blue-900 text-white border-blue-900"
                    : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <StatCard label="Total sessions" value={sessions.length}    sub="all time" />
          <StatCard label="Completed"       value={completed.length}  sub="sessions" />
          <StatCard label="Avg score"       value={avg}               sub="out of 50" />
          <StatCard label="Best score"      value={best}              sub="highest session" />
        </div>

        {/* Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

          {/* Table head */}
          <div className="hidden sm:grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] px-5 py-3 bg-slate-50 border-b border-slate-100">
            {["Role", "Difficulty", "Questions", "Score", "Status", "Date"].map((h) => (
              <p key={h} className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">{h}</p>
            ))}
          </div>

          {/* Body */}
          {loading ? (
            <div className="flex items-center justify-center py-14 gap-2 text-sm text-slate-400">
              <svg className="animate-spin w-4 h-4 text-blue-900" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="40 60" />
              </svg>
              Loading sessions…
            </div>
          ) : error ? (
            <div className="flex items-center gap-2 m-5 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="flex-shrink-0">
                <circle cx="6.5" cy="6.5" r="5.5" stroke="#dc2626" strokeWidth="1.2" />
                <path d="M6.5 4v3M6.5 8.5v.5" stroke="#dc2626" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              {error}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-14">
              <div className="w-11 h-11 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <rect x="3" y="3" width="12" height="12" rx="2.5" stroke="#94a3b8" strokeWidth="1.3" />
                  <path d="M6 9h6M6 12h4" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-slate-700">No sessions found</p>
              <p className="text-xs text-slate-400 mt-1">Start a mock interview to see your history here.</p>
            </div>
          ) : (
            filtered.map((s) => (
              <div
                key={s.sessionId}
                className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] items-center px-5 py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer gap-2 sm:gap-0"
              >
                {/* Role + date */}
                <div>
                  <p className="text-sm font-semibold text-slate-800">{s.role}</p>
                  <p className="text-xs text-slate-400 mt-0.5 sm:hidden">{fmtDate(s.date)}</p>
                </div>

                {/* Difficulty */}
                <div>
                  <Pill
                    label={diffMeta[s.difficulty]?.label ?? s.difficulty}
                    cls={diffMeta[s.difficulty]?.cls ?? "bg-slate-50 text-slate-600 border-slate-200"}
                  />
                </div>

                {/* Questions */}
                <p className="text-sm font-semibold text-slate-700">{s.totalQuestions}</p>

                {/* Score */}
                <ScoreBar score={s.averageScore} />

                {/* Status */}
                <div>
                  {s.completed
                    ? <Pill label="Completed"  cls="bg-emerald-50 text-emerald-700 border-emerald-200" />
                    : <Pill label="Incomplete" cls="bg-slate-100 text-slate-500 border-slate-200" />}
                </div>

                {/* Date */}
                <p className="text-xs text-slate-400 hidden sm:block">{fmtDate(s.date)}</p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
