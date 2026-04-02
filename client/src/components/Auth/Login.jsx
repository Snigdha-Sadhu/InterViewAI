import { useState, useContext } from 'react';
import API from '../../API/api';
import { AuthContext } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const GlobalStyle = () => (
  <style>{`
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
    .login-fade { animation: fadeUp .4s ease both; }
    .login-spinner {
      display: inline-block; width: 14px; height: 14px;
      border: 2px solid rgba(255,255,255,.3); border-top-color: #fff;
      border-radius: 50%; animation: spin .6s linear infinite; vertical-align: middle;
    }
  `}</style>
);

/* ── Small reusable field ── */
const Field = ({ label, type, value, onChange, placeholder, autoComplete, icon }) => (
  <div className="mb-4">
    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
      {label}
    </label>
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
        {icon}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-slate-800 bg-white outline-none transition-all focus:border-blue-700 focus:ring-2 focus:ring-blue-100 placeholder-slate-400"
      />
    </div>
  </div>
);

const EmailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.1"/>
    <path d="M1.5 4.5l5.5 4 5.5-4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
  </svg>
);

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="3" y="6" width="8" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.1"/>
    <path d="M5 6V4.5a2 2 0 014 0V6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
  </svg>
);

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <GlobalStyle />
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
        <div
          className="login-fade w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 bg-white border border-slate-200 rounded-2xl overflow-hidden"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
        >

          {/* ── Left branding panel ── */}
          <div className="bg-blue-900 p-10 flex flex-col justify-between">
            <div>
              {/* Logo */}
              <div className="flex items-center gap-2.5 mb-10">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="2" y="2" width="5" height="5" rx="1" fill="white" opacity=".9"/>
                    <rect x="9" y="2" width="5" height="5" rx="1" fill="white" opacity=".55"/>
                    <rect x="2" y="9" width="5" height="5" rx="1" fill="white" opacity=".55"/>
                    <rect x="9" y="9" width="5" height="5" rx="1" fill="white" opacity=".9"/>
                  </svg>
                </div>
                <span className="text-sm font-semibold text-white">InterviewAI</span>
              </div>

              {/* Headline */}
              <h2 className="text-[22px] font-semibold text-white leading-snug mb-3">
                Prepare smarter.<br />Land your next role.
              </h2>
              <p className="text-sm text-white/60 leading-relaxed mb-8">
                AI-powered mock interviews with instant feedback tailored to your target role.
              </p>

              {/* Features */}
              <div className="flex flex-col gap-3">
                {[
                  "Role-specific questions across all difficulty levels",
                  "Instant scoring on accuracy, depth and clarity",
                  "Detailed reports with ideal answers and concept gaps",
                ].map((f, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-white/12 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <p className="text-xs text-white/65 leading-relaxed">{f}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-white/30 mt-8">Trusted by 10,000+ candidates worldwide</p>
          </div>

          {/* ── Right form panel ── */}
          <div className="p-10 flex flex-col justify-center">
            <p className="text-[11px] font-semibold text-blue-700 uppercase tracking-widest mb-1">Welcome back</p>
            <h1 className="text-xl font-semibold text-slate-900 mb-1">Sign in to your account</h1>
            <p className="text-sm text-slate-500 mb-7">
              Don't have an account?{' '}
              <Link to="/signup" className="text-blue-700 font-semibold hover:underline">
                Create one free
              </Link>
            </p>

            {/* Error message */}
            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 mb-4">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="flex-shrink-0">
                  <circle cx="6.5" cy="6.5" r="5.5" stroke="#dc2626" strokeWidth="1.2"/>
                  <path d="M6.5 4v3M6.5 8.5v.5" stroke="#dc2626" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                <p className="text-xs text-red-700">{error}</p>
              </div>
            )}

            <form onSubmit={submit} noValidate>
              <Field
                label="Email address"
                type="email"
                value={form.email}
                onChange={(e) => { setError(''); setForm({ ...form, email: e.target.value }); }}
                placeholder="you@example.com"
                autoComplete="username"
                icon={<EmailIcon />}
              />
              <Field
                label="Password"
                type="password"
                value={form.password}
                onChange={(e) => { setError(''); setForm({ ...form, password: e.target.value }); }}
                placeholder="••••••••"
                autoComplete="current-password"
                icon={<LockIcon />}
              />

              <div className="flex justify-end mb-5 -mt-2">
                <a href="#" className="text-xs text-blue-700 hover:underline">Forgot password?</a>
              </div>

              <button
                type="submit"
                disabled={loading || !form.email || !form.password}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-blue-900 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all"
                style={{ boxShadow: !loading && form.email && form.password ? "0 2px 10px rgba(30,58,138,.25)" : "none" }}
              >
                {loading ? <><span className="login-spinner" />Signing in…</> : <>
                  Sign in
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </>}
              </button>
            </form>

            {/* Divider + signup link */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-slate-100" />
              <span className="text-[11px] text-slate-400">or</span>
              <div className="flex-1 h-px bg-slate-100" />
            </div>

            <p className="text-center text-xs text-slate-500">
              New to InterviewAI?{' '}
              <Link to="/signup" className="text-blue-700 font-semibold hover:underline">
                Create a free account
              </Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}
