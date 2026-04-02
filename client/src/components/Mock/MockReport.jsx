import { useState, useEffect, useRef } from "react";
//import API from "../Desktop/Interview-Coach/client/src/API/api";
import API from "../../API/api";

const scoreColor = (score) => {
  if (score >= 80) return "#00E5A0";
  if (score >= 60) return "#FFB547";
  return "#FF5C5C";
};

const scoreLabel = (score) => {
  if (score >= 80) return "Strong";
  if (score >= 60) return "Fair";
  return "Weak";
};

function AnimatedNumber({ value, duration = 1200 }) {
  const [display, setDisplay] = useState(0);
  const start = useRef(null);
  useEffect(() => {
    start.current = null;
    const step = (ts) => {
      if (!start.current) start.current = ts;
      const prog = Math.min((ts - start.current) / duration, 1);
      const ease = 1 - Math.pow(1 - prog, 3);
      setDisplay(Math.round(ease * value));
      if (prog < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value, duration]);
  return <>{display}</>;
}

function CircleGauge({ score }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const [offset, setOffset] = useState(circ);
  useEffect(() => {
    const t = setTimeout(() => setOffset(circ - (score / 100) * circ), 100);
    return () => clearTimeout(t);
  }, [score, circ]);
  const color = scoreColor(score);
  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <circle cx="70" cy="70" r={r} fill="none" stroke="#1a1a2e" strokeWidth="10" />
      <circle
        cx="70" cy="70" r={r} fill="none"
        stroke={color} strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        transform="rotate(-90 70 70)"
        style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.34,1.56,0.64,1)" }}
      />
      <text x="70" y="64" textAnchor="middle" fill={color} fontSize="26" fontWeight="700" fontFamily="'DM Mono', monospace">{score}</text>
      <text x="70" y="82" textAnchor="middle" fill="#666" fontSize="11" fontFamily="'DM Sans', sans-serif">/ 100</text>
    </svg>
  );
}

function QuestionCard({ q, index, expanded, onToggle }) {
  const color = scoreColor(q.score);
  return (
    <div
      onClick={onToggle}
      style={{
        background: expanded ? "#111128" : "#0d0d1f",
        border: `1px solid ${expanded ? color + "55" : "#ffffff10"}`,
        borderRadius: "16px",
        padding: "20px 24px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        marginBottom: "12px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {expanded && (
        <div style={{
          position: "absolute", top: 0, left: 0, width: "3px", height: "100%",
          background: color, borderRadius: "3px 0 0 3px",
        }} />
      )}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div style={{
          width: "36px", height: "36px", borderRadius: "10px",
          background: color + "18", border: `1px solid ${color}40`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "13px", fontWeight: "700", color, fontFamily: "'DM Mono', monospace",
          flexShrink: 0,
        }}>Q{index + 1}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: "#e0e0f0", fontSize: "14px", fontWeight: "500", lineHeight: "1.4", fontFamily: "'DM Sans', sans-serif" }}>
            {q.question}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
          <div style={{
            fontSize: "11px", fontWeight: "600", color,
            background: color + "15", padding: "4px 10px",
            borderRadius: "20px", fontFamily: "'DM Mono', monospace",
            letterSpacing: "0.05em",
          }}>{scoreLabel(q.score)}</div>
          <div style={{ fontSize: "18px", fontWeight: "700", color, fontFamily: "'DM Mono', monospace", minWidth: "40px", textAlign: "right" }}>
            {q.score}
          </div>
          <div style={{ color: "#555", fontSize: "18px", transition: "transform 0.3s", transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}>▾</div>
        </div>
      </div>

      {expanded && (
        <div style={{ marginTop: "20px", paddingTop: "20px", borderTop: "1px solid #ffffff0d" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div style={{ background: "#0a0a1a", borderRadius: "12px", padding: "14px 16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.12em", color: "#555", fontFamily: "'DM Mono', monospace", marginBottom: "8px", textTransform: "uppercase" }}>Your Answer</div>
              <div style={{ color: "#c0c0d8", fontSize: "13px", lineHeight: "1.6", fontFamily: "'DM Sans', sans-serif" }}>{q.userAnswer}</div>
            </div>
            <div style={{ background: "#0a0a1a", borderRadius: "12px", padding: "14px 16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.12em", color: "#555", fontFamily: "'DM Mono', monospace", marginBottom: "8px", textTransform: "uppercase" }}>Feedback</div>
              <div style={{ color: "#c0c0d8", fontSize: "13px", lineHeight: "1.6", fontFamily: "'DM Sans', sans-serif" }}>{
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
  
  <div><span style={{ color: "#00E5A0" }}>Strength:</span> {q.feedback?.strengths}</div>
  
  <div><span style={{ color: "#FF5C5C" }}>Weakness:</span> {q.feedback?.weaknesses}</div>
  
  <div><span style={{ color: "#FFB547" }}>Improve:</span> {q.feedback?.improvements}</div>
  
  <div><span style={{ color: "#6c63ff" }}>Ideal:</span> {q.feedback?.idealAnswer}</div>

</div>}</div>
            </div>
          </div>
          {q.missingConcepts?.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
              <span style={{ fontSize: "10px", color: "#555", letterSpacing: "0.1em", fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>Missing:</span>
              {q.missingConcepts.map((c) => (
                <span key={c} style={{
                  fontSize: "11px", color: "#FF5C5C", background: "#FF5C5C15",
                  border: "1px solid #FF5C5C30", padding: "3px 10px",
                  borderRadius: "20px", fontFamily: "'DM Mono', monospace",
                }}>{c}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function MockReport({sessionId}) {
  const [report,setReport] = useState(null);
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [visible, setVisible] = useState(false);
  const[loading,setLoading]=useState(false);
  const [error, setError] = useState(null);
const genReport = async (sessionId) => {
  try {
    setError(null); // reset previous error

    const res = await API.get(`/mock/report/${sessionId}`);
    setReport(res.data);

  } catch (error) {
    console.error(error);

    const msg =
      error.response?.data?.message || "Error generating report";

    setError(msg);
  }
};
 useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
      setReport(null);
    await genReport(sessionId);
    setLoading(false);
  };
  fetchData();
}, [sessionId]);


  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);
if (loading) {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#07071a"
    }}>
      <div style={{
        width: "50px",
        height: "50px",
        border: "5px solid #ffffff20",
        borderTop: "5px solid #6c63ff",
        borderRadius: "50%",
        animation: "spin 1s linear infinite"
      }} />
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

if (error) {
  return (
    <div style={{ color: "#FF5C5C", textAlign: "center", marginTop: "50px" }}>
      ❌ {error}
    </div>
  );
}

if (!report) return   <div>No report</div>;;
  const strong = report.questions.filter((q) => q.score >= 80).length;
  const fair = report.questions.filter((q) => q.score >= 60 && q.score < 80).length;
  const weak = report.questions.filter((q) => q.score < 60).length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500;700&family=DM+Sans:wght@400;500;600&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #07071a; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #ffffff18; border-radius: 4px; }
        .stat-card { transition: transform 0.2s ease, border-color 0.2s ease; }
        .stat-card:hover { transform: translateY(-3px); border-color: #ffffff25 !important; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shimmer { 0%,100% { opacity:0.5; } 50% { opacity:1; } }
        .fade-up { animation: fadeUp 0.6s ease forwards; opacity: 0; }
        .d1 { animation-delay: 0.05s; }
        .d2 { animation-delay: 0.15s; }
        .d3 { animation-delay: 0.25s; }
        .d4 { animation-delay: 0.35s; }
        .d5 { animation-delay: 0.45s; }
        .d6 { animation-delay: 0.55s; }
      `}</style>

      <div style={{
        minHeight: "100vh", background: "#07071a",
        fontFamily: "'DM Sans', sans-serif",
        padding: "0 0 80px",
        opacity: visible ? 1 : 0, transition: "opacity 0.4s ease",
      }}>

        {/* Header Banner */}
        <div className="fade-up d1" style={{
          background: "linear-gradient(135deg, #0f0f2e 0%, #12123a 50%, #0a0a22 100%)",
          borderBottom: "1px solid #ffffff0a",
          padding: "48px 40px 40px",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: "-60px", right: "-60px",
            width: "300px", height: "300px", borderRadius: "50%",
            background: "radial-gradient(circle, #6c63ff18 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", bottom: "-40px", left: "30%",
            width: "200px", height: "200px", borderRadius: "50%",
            background: "radial-gradient(circle, #00E5A018 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          <div style={{ maxWidth: "860px", margin: "0 auto", position: "relative" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
              <div>
                <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#6c63ff", fontFamily: "'DM Mono', monospace", marginBottom: "12px", textTransform: "uppercase" }}>
                  ◈ Interview Report
                </div>
                <h1 style={{ fontSize: "38px", fontWeight: "800", color: "#fff", fontFamily: "'Syne', sans-serif", lineHeight: "1.1", marginBottom: "10px" }}>
                  {report.role}
                </h1>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "12px", color: "#8888aa", fontFamily: "'DM Mono', monospace" }}>
                    Difficulty: <span style={{ color: "#FFB547" }}>{report.difficulty}</span>
                  </span>
                  <span style={{ color: "#333" }}>·</span>
                  <span style={{ fontSize: "12px", color: "#8888aa", fontFamily: "'DM Mono', monospace" }}>
                    {report.totalQuestions} Questions
                  </span>
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <CircleGauge score={report.averageScore} />
                <div style={{ fontSize: "11px", color: "#8888aa", marginTop: "6px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>
                  avg score
                </div>
              </div>
            </div>

            {/* Performance Badge */}
            <div style={{
              marginTop: "24px",
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: scoreColor(report.averageScore) + "12",
              border: `1px solid ${scoreColor(report.averageScore)}30`,
              borderRadius: "12px", padding: "10px 18px",
            }}>
              <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: scoreColor(report.averageScore), animation: "shimmer 2s ease infinite" }} />
              <span style={{ fontSize: "13px", color: scoreColor(report.averageScore), fontWeight: "600", fontFamily: "'DM Sans', sans-serif" }}>
                {report.performance}
              </span>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 40px" }}>

          {/* Stats Row */}
          <div className="fade-up d2" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginTop: "32px" }}>
            {[
              { label: "Strong", value: strong, color: "#00E5A0", desc: "score ≥ 80" },
              { label: "Fair", value: fair, color: "#FFB547", desc: "score 60–79" },
              { label: "Weak", value: weak, color: "#FF5C5C", desc: "score < 60" },
            ].map((s) => (
              <div key={s.label} className="stat-card" style={{
                background: "#0d0d1f", border: "1px solid #ffffff0d",
                borderRadius: "16px", padding: "20px 22px",
              }}>
                <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#555", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", marginBottom: "10px" }}>{s.label}</div>
                <div style={{ fontSize: "36px", fontWeight: "700", color: s.color, fontFamily: "'DM Mono', monospace", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "#444", marginTop: "6px", fontFamily: "'DM Mono', monospace" }}>{s.desc}</div>
              </div>
            ))}
          </div>

          {/* Score Bar */}
          <div className="fade-up d3" style={{
            background: "#0d0d1f", border: "1px solid #ffffff0d",
            borderRadius: "16px", padding: "22px 24px", marginTop: "14px",
          }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#555", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", marginBottom: "14px" }}>Score Breakdown</div>
            <div style={{ display: "flex", height: "10px", borderRadius: "10px", overflow: "hidden", gap: "2px" }}>
                
              {report?.questions?.map((q, i) => (
                <div key={i} style={{
                  flex: 1, background: scoreColor(q.score),
                  borderRadius: "4px", opacity: 0.85,
                  transition: "opacity 0.2s", cursor: "pointer",
                }}
                  onMouseEnter={(e) => e.target.style.opacity = 1}
                  onMouseLeave={(e) => e.target.style.opacity = 0.85}
                  title={`Q${i + 1}: ${q.score}`}
                />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
              {report?.questions?.map((q, i) => (
                <div key={i} style={{ flex: 1, textAlign: "center", fontSize: "11px", color: scoreColor(q.score), fontFamily: "'DM Mono', monospace" }}>
                  {q.score}
                </div>
              ))}
            </div>
          </div>

          {/* Weak Concepts */}
          {report?.weakConcepts?.length > 0 && (
            <div className="fade-up d4" style={{
              background: "#0d0d1f", border: "1px solid #FF5C5C20",
              borderRadius: "16px", padding: "22px 24px", marginTop: "14px",
            }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#555", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", marginBottom: "14px" }}>
                Areas to Improve
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {report.weakConcepts.map((c) => (
                  <div key={c} style={{
                    display: "flex", alignItems: "center", gap: "8px",
                    background: "#FF5C5C0d", border: "1px solid #FF5C5C25",
                    borderRadius: "10px", padding: "8px 14px",
                  }}>
                    <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#FF5C5C", flexShrink: 0 }} />
                    <span style={{ fontSize: "13px", color: "#FF8888", fontFamily: "'DM Mono', monospace" }}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Questions */}
          <div className="fade-up d5" style={{ marginTop: "32px" }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#555", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", marginBottom: "16px" }}>
              Question Review
            </div>
            
            {report?.questions?.map((q, i) => (
              <QuestionCard
                key={i} q={q} index={i}
                expanded={expandedIdx === i}
                onToggle={() => setExpandedIdx(expandedIdx === i ? null : i)}
              />
            ))}
          </div>

          {/* Footer CTA */}
          <div className="fade-up d6" style={{
            marginTop: "32px", display: "flex", gap: "12px", flexWrap: "wrap",
          }}>
            
           
          </div>
        </div>
      </div>
    </>
  );
}
