import { Link } from "react-router-dom";

const features = [
  {
    title: "Role-specific questions",
    desc: "Tailored questions for 50+ roles across engineering, design, product, and data.",
    bg: "bg-blue-50",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="7" stroke="#1e40af" strokeWidth="1.3" />
        <path d="M9 6v4M9 11.5v.5" stroke="#1e40af" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Instant AI feedback",
    desc: "Every answer scored out of 10 with strengths, weaknesses, and an ideal answer.",
    bg: "bg-emerald-50",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3 9.5l4 4 8-8" stroke="#166534" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Full mock sessions",
    desc: "Run timed mock interviews and get a complete report with your average score.",
    bg: "bg-violet-50",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="3" y="3" width="12" height="12" rx="2.5" stroke="#5b21b6" strokeWidth="1.3" />
        <path d="M6 9h6M6 12h4" stroke="#5b21b6" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
];



export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">

      {/* ── Nav ── */}
      <nav className="flex items-center justify-between px-8 h-14 border-b border-slate-100 sticky top-0 bg-white z-10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-900 flex items-center justify-center flex-shrink-0">
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".9" />
              <rect x="8"   y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".55" />
              <rect x="1.5" y="8"   width="4.5" height="4.5" rx="1" fill="white" opacity=".55" />
              <rect x="8"   y="8"   width="4.5" height="4.5" rx="1" fill="white" opacity=".9" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-slate-800">InterviewAI</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm text-slate-500 hover:text-slate-800 transition-colors">
            Log in
          </Link>
          <Link
            to="/signup"
            className="text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors"
          >
            Get started free
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-5xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-full px-3 py-1 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            AI-powered interview prep
          </span>
          <h1 className="text-4xl font-bold text-slate-900 leading-tight tracking-tight mb-4">
            Prepare smarter.<br />
            <span className="text-blue-900">Land your next role.</span>
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed mb-8 max-w-sm">
            Practice with AI-generated questions, get instant scored feedback, and know exactly what to study before your interview.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 px-5 py-2.5 rounded-lg transition-colors"
            >
              Start for free
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2.5 6.5h8M7 3l3.5 3.5L7 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link to="/login" className="text-sm text-slate-500 hover:text-slate-700 border border-slate-200 px-4 py-2.5 rounded-lg transition-colors">
              Log in
            </Link>
          </div>

          {/* Stats */}
         
        </div>

        {/* Right — UI preview card */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-100 px-4 py-2.5 flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
          </div>
          <div className="p-5">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
              Question · Frontend Developer · Medium
            </p>
            <div className="text-xs text-slate-700 leading-relaxed bg-slate-50 border-l-2 border-blue-600 px-3 py-2.5 rounded-r-lg mb-4">
              Explain how the React virtual DOM works and why it improves performance over direct DOM manipulation.
            </div>
            <div className="flex items-center gap-3 mb-3">
              <div>
                <p className="text-[10px] text-slate-400 mb-0.5">Score</p>
                <p className="text-xl font-bold text-emerald-600">8.4 / 10</p>
              </div>
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[84%] bg-emerald-500 rounded-full" />
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                Strong
              </span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 rounded-full px-2.5 py-1">
                Missing: React Fiber
              </span>
              <span className="text-[10px] bg-violet-50 text-violet-700 border border-violet-200 rounded-full px-2.5 py-1">
                Ideal answer available
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* ── Features ── */}
      <section className="bg-slate-50 py-16 px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold text-blue-700 uppercase tracking-widest text-center mb-2">Features</p>
          <h2 className="text-2xl font-bold text-slate-900 text-center tracking-tight mb-10">
            Everything you need to prepare
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-5">
                <div className={`w-9 h-9 ${f.bg} rounded-lg flex items-center justify-center mb-4`}>
                  {f.icon}
                </div>
                <p className="text-sm font-semibold text-slate-800 mb-1.5">{f.title}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* ── CTA ── */}
      <section className="py-16 px-8 text-center">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-3">
          Ready to start preparing?
        </h2>
        <p className="text-sm text-slate-500 mb-7">
          No credit card needed. Start practicing in under 60 seconds.
        </p>
        <Link
          to="/signup"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 px-6 py-3 rounded-lg transition-colors"
        >
          Create free account
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M2.5 6.5h8M7 3l3.5 3.5L7 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-100 px-8 py-5 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-blue-900 flex items-center justify-center">
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
              <rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".9" />
              <rect x="8"   y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".55" />
              <rect x="1.5" y="8"   width="4.5" height="4.5" rx="1" fill="white" opacity=".55" />
              <rect x="8"   y="8"   width="4.5" height="4.5" rx="1" fill="white" opacity=".9" />
            </svg>
          </div>
          <span className="text-xs font-semibold text-slate-700">InterviewAI</span>
        </div>
        <p className="text-xs text-slate-400 mr-0">© 2025 InterviewAI. All rights reserved.</p>
       
      </footer>

    </div>
  );
}
