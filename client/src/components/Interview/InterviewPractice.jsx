import { useState } from "react";
import API from "../../API/api";

const diffLabel = { easy: "Easy", medium: "Medium", hard: "Hard" };
const diffPillCls = {
  easy: "bg-emerald-50 text-emerald-700 border-emerald-200",
  medium: "bg-amber-50 text-amber-700 border-amber-200",
  hard: "bg-red-50 text-red-700 border-red-200",
};

/* ── tiny keyframes only ── */
const GlobalStyle = () => (
  <style>{`
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes fadeUp { from { opacity:0;transform:translateY(10px); } to { opacity:1;transform:translateY(0); } }
    @keyframes barFill { from { width:0; } }
    .fade-up { animation: fadeUp .3s ease both; }
    .score-fill { animation: barFill 1s cubic-bezier(.22,1,.36,1) both; }
    .spinner {
      display:inline-block;width:12px;height:12px;
      border:1.5px solid rgba(255,255,255,.3);border-top-color:#fff;
      border-radius:50%;animation:spin .6s linear infinite;vertical-align:middle;
    }
    .spinner-dark { border-color:#e2e8f0;border-top-color:#1e3a8a; }
    textarea::-webkit-scrollbar { width:4px; }
    textarea::-webkit-scrollbar-thumb { background:#cbd5e1;border-radius:4px; }
  `}</style>
);

/* ── Pill badge ── */
const Pill = ({ label, cls }) => (
  <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${cls}`}>
    <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
    {label}
  </span>
);

/* ── Score bar ── */
const ScoreBar = ({ score }) => {
  const pct = Math.min(100, Math.max(0, score / 10 * 100));
  const color = score >= 7 ? "#16a34a" : score >= 5 ? "#d97706" : "#dc2626";
  const note = score >= 7 ? "Well above average" : score >= 5 ? "Around average" : "Below average";
  const pillCls = score >= 7 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : score >= 5 ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-red-50 text-red-700 border-red-200";
  const pillLabel = score >= 7 ? "Strong" : score >= 5 ? "Moderate" : "Needs work";
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4 flex items-center gap-4">
      <div className="flex-shrink-0">
        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Score</p>
        <p className="text-3xl font-bold leading-none" style={{ color }}>{score}<span className="text-base font-normal text-slate-400">/10</span></p>
        <p className="text-[11px] text-slate-400 mt-1">{note}</p>
      </div>
      <div className="flex-1">
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full rounded-full score-fill" style={{ width: `${pct}%`, background: color }} />
        </div>
      </div>
      <Pill label={pillLabel} cls={pillCls} />
    </div>
  );
};

export default function InterviewPractice() {
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("easy");
  const [questionData, setQuestionData] = useState(null);
  const [findanswer, setfindAnswer] = useState(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);

  const generateQuestion = async () => {
    try {
      setLoading(true);
      const res = await API.post("/interview/generate-question", { role, difficulty });
      setQuestionData(res.data);
      console.log(res.data);
      setResult(null);
      setAnswer("");
      setfindAnswer(null);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const evaluateAnswer = async () => {

    setLoading(true);
    console.log( questionData.question);
    try {
      const res = await API.post("/interview/evaluate", {
        question: questionData.question,
        answer,
        requiredConcepts: questionData.requiredConcepts,
      });
      setResult(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const practicesimilarqes = async () => {
    setLoading(true);
    try {
       console.log(`/interview/similar/${questionData.mainquesId}`)
       console.log(`/interview/similar/${questionData.questionId}`)
      if(questionData.mainquesId){
     
      const res = await API.post(`/interview/similar/${questionData.mainquesId}`, {
        question: questionData.question,
        requiredConcepts: questionData.requiredConcepts,
        difficulty,
        role,
      });
      setQuestionData(res.data);
      console.log("in practice",res.data);
    }else{
 
      const res = await API.post(`/interview/similar/${questionData.questionId}`, {
        question: questionData.question,
        requiredConcepts: questionData.requiredConcepts,
        difficulty,
        role,
      });
      setQuestionData(res.data);
      console.log("in practice",res.data);
    }
      
      setResult(null);
      setAnswer("");
      setfindAnswer(null);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const showAnswer = async () => {
    try {
      console.log("in answer",questionData)
      const res = await API.get(`/interview/answer/${questionData.questionId}`);
      setfindAnswer(res.data);
      console.log(res.data)
    } catch (err) { console.error(err); }
  };

  /* shared input style */
  const fieldCls = "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 bg-white outline-none transition-all focus:border-blue-600 focus:ring-2 focus:ring-blue-100 placeholder-slate-400";
  const selectStyle = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%2394a3b8' stroke-width='1.4' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 10px center",
    paddingRight: 28,
    appearance: "none",
  };

  return (
    <>
      <GlobalStyle />
      <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>

        {/* ── Nav ── */}
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center gap-3 sticky top-0 z-10">
          <div className="w-7 h-7 rounded-lg bg-blue-900 flex items-center justify-center flex-shrink-0">
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".9"/>
              <rect x="8" y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".55"/>
              <rect x="1.5" y="8" width="4.5" height="4.5" rx="1" fill="white" opacity=".55"/>
              <rect x="8" y="8" width="4.5" height="4.5" rx="1" fill="white" opacity=".9"/>
            </svg>
          </div>
          <span className="text-sm font-semibold text-slate-800">InterviewAI</span>
          <div className="w-px h-4 bg-slate-200 mx-1" />
          <span className="text-xs text-slate-400">Practice session</span>
          {questionData && (
            <div className="ml-auto flex items-center gap-2">
              <Pill label={role} cls="bg-blue-50 text-blue-700 border-blue-200" />
              <Pill label={diffLabel[difficulty]} cls={diffPillCls[difficulty]} />
            </div>
          )}
        </header>

        <main className="flex justify-center px-4 py-10 pb-20">
          <div className="w-full max-w-2xl">

            {/* Page heading */}
            <div className="mb-6">
              <p className="text-[11px] font-semibold text-blue-700 uppercase tracking-widest mb-1">Interview Practice</p>
              <h1 className="text-xl font-bold text-slate-900 mb-1">AI-powered question trainer</h1>
              <p className="text-sm text-slate-500">Generate role-specific questions, write your answer, and receive instant AI feedback.</p>
            </div>

            {/* ── Config card ── */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 mb-4" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-3 items-end">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Target role</label>
                  <input
                    className={fieldCls}
                    placeholder="e.g. Frontend Developer, Data Analyst…"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Difficulty</label>
                  <select
                    className={fieldCls}
                    style={selectStyle}
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    disabled={loading}
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <button
                  disabled={loading || !role.trim()}
                  onClick={generateQuestion}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all"
                  style={{ boxShadow: role.trim() && !loading ? "0 2px 8px rgba(30,58,138,.25)" : "none" }}
                >
                  {loading ? <><span className="spinner" />Generating…</> : questionData ? "Next question →" : "Generate question →"}
                </button>
              </div>
            </div>

            {/* ── Question + Answer card ── */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 mb-4 fade-up" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
              {!questionData ? (
                <div className="text-center py-10">
                  <div className="w-11 h-11 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto mb-3">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <circle cx="9" cy="9" r="7.5" stroke="#94a3b8" strokeWidth="1.2"/>
                      <path d="M9 6v4M9 4.5v.5" stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <p className="text-sm text-slate-500">No question generated yet</p>
                  <p className="text-xs text-slate-400 mt-1">Enter a role above and click "Generate question" to begin.</p>
                </div>
              ) : (
                <div className="fade-up">
                  {/* Question */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">Question</span>
                    <Pill label={diffLabel[difficulty]} cls={diffPillCls[difficulty]} />
                  </div>
                  <div
                    className="rounded-lg p-4 mb-5 text-sm text-slate-700 leading-relaxed"
                    style={{ background: "#f8fafc", border: "0.5px solid #e2e8f0", borderLeft: "2.5px solid #1e40af", borderRadius: "0 8px 8px 0" }}
                  >
                    {questionData.question}
                  </div>

                  {/* Answer */}
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Your answer</label>
                  <textarea
                    rows={6}
                    className={`${fieldCls} resize-y leading-relaxed`}
                    placeholder="Write a structured answer. Define the concept, give examples, and cover edge cases…"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    disabled={loading}
                  />
                  <p className="text-right text-[11px] text-slate-400 mt-1 mb-3">{answer.length} characters</p>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-slate-100">
                    <button
                      disabled={loading || answer.trim().length < 8}
                      onClick={evaluateAnswer}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all"
                    >
                      {loading ? <><span className="spinner" />Evaluating…</> : <>
                        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 5.5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        Evaluate answer
                      </>}
                    </button>
                    <button
                      onClick={showAnswer}
                      disabled={loading}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1.2"/><path d="M5.5 4.5v3M5.5 3.2v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                      See reference answer
                    </button>
                    <button
                      onClick={practicesimilarqes}
                      disabled={loading}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1 5.5a4.5 4.5 0 109-0M1 5.5V2M1 5.5h3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      Similar question
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* ── Reference answer ── */}
            {findanswer && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 mb-4 fade-up" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
                <div className="rounded-lg p-4 bg-blue-50 border border-blue-100">
                  <p className="text-[11px] font-semibold text-blue-700 uppercase tracking-widest mb-2">Reference answer</p>
                  <p className="text-sm text-blue-900 leading-relaxed">{findanswer.answer}</p>
                </div>
              </div>
            )}

            {/* ── Result card ── */}
            {result && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 fade-up" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">Evaluation result</span>
                </div>

                <ScoreBar score={result.finalScore} />

                {/* Strengths / Weaknesses */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <div className="rounded-lg p-4 bg-emerald-50 border border-emerald-100">
                    <p className="text-[11px] font-semibold text-emerald-700 uppercase tracking-widest mb-2">Strengths</p>
                    <p className="text-xs text-emerald-800 leading-relaxed">{result.strengths}</p>
                  </div>
                  <div className="rounded-lg p-4 bg-red-50 border border-red-100">
                    <p className="text-[11px] font-semibold text-red-700 uppercase tracking-widest mb-2">Weaknesses</p>
                    <p className="text-xs text-red-800 leading-relaxed">{result.weaknesses}</p>
                  </div>
                </div>

                {/* Improvements */}
                <div className="rounded-lg p-4 bg-amber-50 border border-amber-100 mb-3">
                  <p className="text-[11px] font-semibold text-amber-700 uppercase tracking-widest mb-2">Improvements</p>
                  <p className="text-xs text-amber-800 leading-relaxed">{result.improvements}</p>
                </div>

                {/* Missing concepts */}
                {result.missingConcepts?.length > 0 && (
                  <div className="rounded-lg p-4 bg-violet-50 border border-violet-100 mb-3">
                    <p className="text-[11px] font-semibold text-violet-700 uppercase tracking-widest mb-2">Missing concepts</p>
                    <div className="flex flex-wrap gap-1.5">
                      {result.missingConcepts.map((c, i) => (
                        <span key={i} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-violet-100 border border-violet-200 text-violet-800">
                          <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5l2 2 4-4" stroke="#6d28d9" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ideal answer */}
                <div className="rounded-lg p-4 bg-slate-50 border border-slate-200">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-2">Ideal answer</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{result.idealAnswer}</p>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex justify-between items-center mt-4 px-1">
              <span className="text-[11px] text-slate-400">Powered by AI evaluation engine</span>
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                Responses are private
              </span>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}
