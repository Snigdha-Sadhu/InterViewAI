import React, { useState } from "react";
import API from "../../API/api";
import MockReport from "./MockReport";

/* ─── Google Fonts + Keyframes only ─── */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; }

    .mock-root { font-family: 'Plus Jakarta Sans', sans-serif; }

    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes barFill { from { width: 0; } }
    @keyframes fadeIn  { from { opacity: 0; } to { opacity: 1; } }

    .anim-1 { animation: fadeSlideUp .4s ease both; }
    .anim-2 { animation: fadeSlideUp .4s .08s ease both; }
    .anim-3 { animation: fadeSlideUp .4s .16s ease both; }
    .anim-4 { animation: fadeSlideUp .4s .24s ease both; }
    .anim-fade { animation: fadeIn .3s ease both; }

    .spinner {
      display: inline-block; width: 14px; height: 14px;
      border: 2px solid #cbd5e1; border-top-color: #1e40af;
      border-radius: 50%; animation: spin .65s linear infinite;
      vertical-align: middle; margin-right: 7px;
    }
    .score-fill { animation: barFill 1s cubic-bezier(.22,1,.36,1) both; }

    /* Custom scrollbar for textarea */
    .pro-textarea::-webkit-scrollbar { width: 4px; }
    .pro-textarea::-webkit-scrollbar-track { background: #f1f5f9; }
    .pro-textarea::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
  `}</style>
);

/* ─── Step Tracker ─── */
const StepTracker = ({ stage }) => {
  const steps = [
    { label: "Session Setup",    sub: "Role & difficulty" },
    { label: "Interview",        sub: "Questions & answers" },
    { label: "Results",          sub: "Score & report" },
  ];
  return (
    <div className="flex items-start gap-0 mb-10">
      {steps.map((s, i) => {
        const done   = i < stage;
        const active = i === stage;
        return (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center gap-2 min-w-0">
              {/* circle */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-300"
                style={{
                  background: done ? "#1e40af" : active ? "#fff" : "#f1f5f9",
                  border: done ? "none" : active ? "2px solid #1e40af" : "2px solid #e2e8f0",
                  color: done ? "#fff" : active ? "#1e40af" : "#94a3b8",
                  boxShadow: active ? "0 0 0 4px rgba(30,64,175,.1)" : "none",
                }}
              >
                {done ? (
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M2.5 6.5l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : i + 1}
              </div>
              {/* label */}
              <div className="text-center">
                <p className="text-[11px] font-700 leading-tight"
                   style={{ color: active ? "#1e293b" : done ? "#1e40af" : "#94a3b8", fontWeight: active ? 700 : 500 }}>
                  {s.label}
                </p>
                <p className="text-[10px] text-slate-400 leading-tight mt-0.5 hidden sm:block">{s.sub}</p>
              </div>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 mt-4 mx-2">
                <div className="h-px transition-all duration-500"
                     style={{ background: done ? "#1e40af" : "#e2e8f0" }} />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ─── Score Meter ─── */
const ScoreMeter = ({ score }) => {
  const pct = Math.min(100, Math.max(0, (score / 10) * 100));
  const color = pct >= 70 ? "#16a34a" : pct >= 40 ? "#d97706" : "#dc2626";
  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Overall Score</span>
        <span className="text-3xl font-extrabold" style={{ color, fontVariantNumeric: "tabular-nums" }}>
          {score}<span className="text-base font-medium text-slate-400">/10</span>
        </span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full rounded-full score-fill"
          style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}cc, ${color})` }}
        />
      </div>
      <p className="text-xs text-slate-400 mt-1.5">
        {pct >= 70 ? "Strong performance — well above average" : pct >= 40 ? "Moderate — room to grow" : "Needs improvement — review core concepts"}
      </p>
    </div>
  );
};

/* ─── Difficulty pill ─── */
const DiffPill = ({ val }) => {
  const map = {
    easy:   { label: "Easy",   cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    medium: { label: "Medium", cls: "bg-amber-50 text-amber-700 border-amber-200" },
    hard:   { label: "Hard",   cls: "bg-red-50 text-red-700 border-red-200" },
  }[val];
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${map.cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {map.label}
    </span>
  );
};

/* ─── Main Component ─── */
const MockSession = () => {
  const [role, setRole]               = useState("");
  const [difficulty, setDifficulty]   = useState("easy");
  const [loading, setLoading]         = useState(false);
  const [questionRes, setQuestionRes] = useState(null);
  const [mockRes, setMockRes]         = useState(null);
  const [reportSessionId, setReportSessionId] = useState(null);
  const [answer, setAnswer]           = useState("");
  const [showReport, setShowReport]   = useState(false);

  const stage = mockRes ? 2 : questionRes ? 1 : 0;

  const startMock = async () => {
    setLoading(true);
    try {
      const res = await API.post("/mock/start", { role, difficulty });
      setQuestionRes(res.data);
      console.log(res.data)
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const submitMock = async () => {
    if (!questionRes) return;
    setLoading(true);
    try {
      console.log("sessionId is",questionRes.sessionId)
      const res = await API.post(`/mock/submit/${questionRes.sessionId}`, {
        question: questionRes.question.question,
        answer,
        requiredConcepts: questionRes.requiredConcepts,
      });
      console.log("NEW RESPONSE FROM SUBMIT:", res.data);
      setAnswer("");
      if (res.data.message === "Mock completed") {
        setMockRes(res.data);
        
        setReportSessionId(res.data.sessionId);
        setQuestionRes(null);
      } else {
        setQuestionRes(res.data);
      }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  return (
    <>
      <GlobalStyle />

      {/* ── Page shell ── */}
      <div className="mock-root min-h-screen bg-slate-50 flex flex-col">

        {/* ── Top nav bar ── */}
        <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-800 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="2" width="5" height="5" rx="1" fill="white" opacity=".9"/>
                <rect x="9" y="2" width="5" height="5" rx="1" fill="white" opacity=".6"/>
                <rect x="2" y="9" width="5" height="5" rx="1" fill="white" opacity=".6"/>
                <rect x="9" y="9" width="5" height="5" rx="1" fill="white" opacity=".9"/>
              </svg>
            </div>
            <span className="text-sm font-bold text-slate-800 tracking-tight">InterviewAI</span>
          </div>
          <div className="flex items-center gap-3">
            {stage > 0 && <DiffPill val={difficulty} />}
            {stage > 0 && (
              <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full font-medium hidden sm:inline">
                {role}
              </span>
            )}
          </div>
        </header>

        {/* ── Main content ── */}
        <main className="flex-1 flex justify-center px-4 py-10">
          <div className="w-full max-w-2xl">

            {/* Page title */}
            <div className="mb-8 anim-1">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-widest mb-1">Mock Interview</p>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {stage === 0 && "Set up your session"}
                {stage === 1 && "Answer the question"}
                {stage === 2 && "Session complete"}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {stage === 0 && "Configure your role and difficulty level to begin."}
                {stage === 1 && "Take your time. Write a clear, structured answer."}
                {stage === 2 && "Review your performance and download your report."}
              </p>
            </div>

            {/* Step tracker */}
            <div className="bg-white rounded-xl border border-slate-200 px-6 py-5 mb-6 anim-2"
                 style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              <StepTracker stage={stage} />

              {/* ── Stage 0: Setup form ── */}
              {stage === 0 && (
                <div className="anim-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                    {/* Role */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                        Target Role
                      </label>
                      <input
                        className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 bg-white outline-none transition-all duration-200 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        placeholder="e.g. Frontend Developer, Data Scientist…"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        disabled={loading}
                      />
                    </div>

                    {/* Difficulty */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                        Difficulty
                      </label>
                      <select
                        className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 bg-white outline-none appearance-none cursor-pointer transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2394a3b8' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 12px center",
                          paddingRight: 36,
                        }}
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        disabled={loading}
                      >
                        <option value="easy">Easy — Foundational concepts</option>
                        <option value="medium">Medium — Applied knowledge</option>
                        <option value="hard">Hard — Advanced & system design</option>
                      </select>
                    </div>

                    {/* Estimated time */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                        Estimated Duration
                      </label>
                      <div className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-400 bg-slate-50 select-none">
                        {difficulty === "easy" ? "10–15 minutes" : difficulty === "medium" ? "20–25 minutes" : "30–40 minutes"}
                      </div>
                    </div>
                  </div>

                  {/* Info strip */}
                  <div className="flex items-start gap-2.5 bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 mb-5">
                    <svg className="mt-0.5 flex-shrink-0" width="15" height="15" viewBox="0 0 15 15" fill="none">
                      <circle cx="7.5" cy="7.5" r="6.5" stroke="#3b82f6" strokeWidth="1.5"/>
                      <path d="M7.5 6.5v4M7.5 4.5v.5" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <p className="text-xs text-blue-700 leading-relaxed">
                      AI will generate questions tailored to your role and difficulty. Each answer is evaluated on accuracy, depth, and clarity.
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      disabled={loading || !role.trim()}
                      onClick={startMock}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 disabled:bg-slate-300 disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-200"
                      style={{ boxShadow: role.trim() ? "0 2px 8px rgba(30,64,175,.3)" : "none" }}
                    >
                      {loading ? <><span className="spinner" />Generating session…</> : <>Begin Interview <Arrow /></>}
                    </button>
                  </div>
                </div>
              )}

              {/* ── Stage 1: Question + Answer ── */}
              {questionRes && !mockRes && (
                <div className="anim-2">
                  {/* Question */}
                  <div className="mb-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Question</span>
                      <DiffPill val={difficulty} />
                    </div>
                    <div
                      className="rounded-lg p-4 text-sm text-slate-700 leading-relaxed anim-3"
                      style={{
                        background: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        borderLeft: "3px solid #1e40af",
                      }}
                    >
                      {questionRes.question.question}
                    </div>
                  </div>

                  {/* Answer */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                        Your Answer
                      </label>
                      <span className="text-[10px] text-slate-400"
                            style={{ fontFamily: "Fira Code, monospace" }}>
                        {answer.length} chars
                      </span>
                    </div>
                    <textarea
                      rows={7}
                      className="pro-textarea w-full border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-800 bg-white resize-y outline-none transition-all duration-200 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 leading-relaxed anim-4"
                      placeholder="Write a structured, detailed answer. Consider using examples or analogies to strengthen your response…"
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      disabled={loading}
                    />
                  </div>

                  {/* Tips */}
                  <div className="flex items-start gap-2 mb-5 text-xs text-slate-400">
                    <svg className="mt-0.5 flex-shrink-0" width="13" height="13" viewBox="0 0 13 13" fill="none">
                      <circle cx="6.5" cy="6.5" r="5.5" stroke="#cbd5e1" strokeWidth="1.2"/>
                      <path d="M6.5 5.5v3M6.5 4v.5" stroke="#cbd5e1" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                    Tip: Structure your answer with a brief definition, then expand with examples and trade-offs.
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-xs text-slate-400">Answer thoroughly before submitting</span>
                    <button
                      disabled={loading || !answer.trim()}
                      onClick={submitMock}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-200"
                      style={{ boxShadow: answer.trim() ? "0 2px 8px rgba(30,64,175,.3)" : "none" }}
                    >
                      {loading ? <><span className="spinner" />Evaluating…</> : <>Submit Answer <Arrow /></>}
                    </button>
                  </div>
                </div>
              )}

              {/* ── Stage 2: Result ── */}
              {mockRes && (
                <div className="anim-2">
                  {/* Score card */}
                  <div className="rounded-lg border border-slate-200 p-5 mb-4 bg-slate-50">
                    <ScoreMeter score={mockRes.averageScore} />
                  </div>

                  {/* Message */}
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-emerald-50 border border-emerald-100 mb-5">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7l3.5 3.5 6.5-6.5" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-emerald-800">{mockRes.message}</p>
                      <p className="text-xs text-emerald-600 mt-0.5">Your responses have been evaluated and scored.</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <button
                      disabled={loading}
                      onClick={() => setShowReport(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                      style={{ boxShadow: "0 2px 8px rgba(30,64,175,.3)" }}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 2h7l3 3v7a1 1 0 01-1 1H2a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="white" strokeWidth="1.3"/>
                        <path d="M9 2v3h3M4 7h6M4 9.5h4" stroke="white" strokeWidth="1.3" strokeLinecap="round"/>
                      </svg>
                      View Full Report
                    </button>
                    <button
                      onClick={() => { setMockRes(null); setQuestionRes(null); setAnswer(""); setShowReport(false); setReportSessionId(null); }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-600 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-200"
                    >
                      Start New Session
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* ── Bottom meta strip ── */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 anim-3">
              <span>Powered by AI evaluation engine</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                All responses are private
              </span>
            </div>

          </div>
        </main>
      </div>

      {/* ── Report Modal ── */}
      {showReport && reportSessionId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 anim-fade"
          style={{ background: "rgba(15,23,42,0.6)", backdropFilter: "blur(4px)" }}
          onClick={() => setShowReport(false)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-2xl overflow-hidden anim-2"
            style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded bg-blue-800 flex items-center justify-center">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M2 2h6.5l2.5 2.5V11a1 1 0 01-1 1H2a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="white" strokeWidth="1.3"/>
                    <path d="M8.5 2v2.5H11M3.5 6h6M3.5 8h4" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Interview Report</p>
                  <p className="text-[10px] text-slate-400" style={{ fontFamily: "Fira Code, monospace" }}>
                    Session #{reportSessionId}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowReport(false)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Report content */}
            <div className="px-6 py-5 max-h-[70vh] overflow-y-auto">
              <MockReport key={reportSessionId} sessionId={reportSessionId} />
            </div>

            {/* Modal footer */}
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button
                onClick={() => setShowReport(false)}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <button
                className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 transition-colors inline-flex items-center gap-1.5"
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M6.5 1v8M3 6l3.5 3.5L10 6M1 11.5h11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

/* tiny arrow icon */
const Arrow = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M2.5 6.5h8M7 3l3.5 3.5L7 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default MockSession;
