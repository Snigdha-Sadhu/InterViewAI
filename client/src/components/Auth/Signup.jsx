import { useState, useContext, useEffect } from 'react';
import API from '../../API/api';
import { AuthContext } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const UserIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="5" r="3" stroke="currentColor" strokeWidth="1.1" />
    <path d="M1.5 12.5c0-2.485 2.462-4.5 5.5-4.5s5.5 2.015 5.5 4.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const EmailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.1" />
    <path d="M1.5 4.5l5.5 4 5.5-4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="3" y="6" width="8" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.1" />
    <path d="M5 6V4.5a2 2 0 014 0V6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const Field = ({ label, type, value, onChange, placeholder, autoComplete, icon }) => (
  <div className="mb-4">
    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
      {label}
    </label>
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
        {icon}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-slate-800 bg-white outline-none transition-all focus:border-blue-600 focus:ring-2 focus:ring-blue-100 placeholder-slate-400"
      />
    </div>
  </div>
);

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setForm({ name: '', email: '', password: '' }), 50);
    return () => clearTimeout(timer);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await API.post('/auth/signup', form);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.msg || 'Signup failed. Please try again.';
      setError(msg);
      if (msg.includes('User exists')) navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
      <div
        className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 bg-white border border-slate-200 rounded-2xl overflow-hidden"
        style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
      >

        {/* ── Left branding panel ── */}
        <div className="bg-blue-900 p-10 flex flex-col justify-between">
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-10">
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".9" />
                  <rect x="8"   y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".55" />
                  <rect x="1.5" y="8"   width="4.5" height="4.5" rx="1" fill="white" opacity=".55" />
                  <rect x="8"   y="8"   width="4.5" height="4.5" rx="1" fill="white" opacity=".9" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-white">InterviewAI</span>
            </div>

            <h2 className="text-[22px] font-semibold text-white leading-snug mb-3">
              Start your journey to your dream job.
            </h2>
           

            <div className="flex flex-col gap-3">
              {[
                "Role-specific AI-generated questions",
                "Instant scoring and concept feedback",
                "Full mock session reports and history",
              ].map((f, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-white/12 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-xs text-white/65 leading-relaxed">{f}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-white/30 mt-8">Free to start. No credit card required.</p>
        </div>

        {/* ── Right form panel ── */}
        <div className="p-10 flex flex-col justify-center">
          <p className="text-[11px] font-semibold text-blue-700 uppercase tracking-widest mb-1">Get started</p>
          <h1 className="text-xl font-semibold text-slate-900 mb-1">Create your account</h1>
          <p className="text-sm text-slate-500 mb-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-700 font-semibold hover:underline">
              Log in
            </Link>
          </p>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 mb-4">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="flex-shrink-0">
                <circle cx="6.5" cy="6.5" r="5.5" stroke="#dc2626" strokeWidth="1.2" />
                <path d="M6.5 4v3M6.5 8.5v.5" stroke="#dc2626" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              <p className="text-xs text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={submit} autoComplete="off" noValidate>
            <Field
              label="Full name"
              type="text"
              value={form.name}
              onChange={(e) => { setError(''); setForm({ ...form, name: e.target.value }); }}
              placeholder="John Doe"
              autoComplete="off"
              icon={<UserIcon />}
            />
            <Field
              label="Email address"
              type="email"
              value={form.email}
              onChange={(e) => { setError(''); setForm({ ...form, email: e.target.value }); }}
              placeholder="you@example.com"
              autoComplete="off"
              icon={<EmailIcon />}
            />
            <Field
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => { setError(''); setForm({ ...form, password: e.target.value }); }}
              placeholder="Min. 6 characters"
              autoComplete="new-password"
              icon={<LockIcon />}
            />

            <button
              type="submit"
              disabled={loading || !form.name || !form.email || !form.password}
              className="w-full flex items-center justify-center gap-2 py-2.5 mt-2 rounded-lg bg-blue-900 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all"
              style={{ boxShadow: form.name && form.email && form.password && !loading ? "0 2px 10px rgba(30,58,138,.25)" : "none" }}
            >
              {loading ? 'Creating account…' : (
                <>
                  Create account
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-[11px] text-slate-400">or</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          <p className="text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-700 font-semibold hover:underline">
              Log in instead
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
