import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v);
const isMobile = (v) => /^[6-9]\d{9}$/.test(v);
const initialsOf = (user) => (user.name || user.contact || 'LK').replace(/@.*/, '').split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((s) => s[0].toUpperCase()).join('') || 'LK';

const input = 'w-full px-3 py-2.5 text-sm border border-line focus:border-ink focus:outline-none';
const primary = 'w-full py-3 bg-ink text-white text-xs uppercase font-semibold hover:bg-charcoal transition';

// Simulated sign-in / register. Passwords and OTPs are validated for shape only and never stored.
export default function AuthModal() {
  const { closeModal, showToast } = useApp();
  const { user, login, logout } = useAuth();
  const [mode, setMode] = useState('signin'); // signin | register
  const [method, setMethod] = useState('A');  // A: password, B: instant OTP
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', contact: '', password: '', otp: '4821' });
  const [error, setError] = useState('');

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setError(''); };
  const total = method === 'A' ? 3 : 2;
  const labels = method === 'A' ? ['Mobile / Email', 'Password', 'Verify OTP'] : ['Mobile / Email', 'Verify OTP'];
  const otpStep = method === 'A' ? 3 : 2;

  const switchMethod = (m) => { setMethod(m); setStep(1); setError(''); };
  const switchMode = () => { setMode(mode === 'signin' ? 'register' : 'signin'); setStep(1); setError(''); };

  const next = () => {
    const c = form.contact.trim();
    if (step === 1) {
      if (mode === 'register' && form.name.trim().length < 2) return setError('Please enter your name.');
      if (!isEmail(c) && !isMobile(c)) return setError('Enter a valid email or 10-digit mobile number.');
      return setStep(2);
    }
    if (method === 'A' && step === 2) {
      if (form.password.length < 6) return setError('Password must be at least 6 characters.');
      return setStep(3);
    }
    if (!/^\d{4}$/.test(form.otp)) return setError('Enter the 4-digit OTP.');
    login({ name: mode === 'register' ? form.name.trim() : '', contact: c });
    showToast(mode === 'register' ? 'Account created & signed in' : 'Signed in');
    setForm({ name: '', contact: '', password: '', otp: '4821' });
    setStep(1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40" onMouseDown={(e) => e.target === e.currentTarget && closeModal()}>
      <div className="bg-white w-full max-w-md border border-line overflow-hidden" role="dialog" aria-modal="true" aria-label="Sign in or register">
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between">
          <div>
            <h3 className="font-serif text-xl font-semibold text-ink">Sign In / Register</h3>
            <p className="text-[10px] uppercase tracking-[0.08em] text-muted mt-0.5">Module 1 • Account &amp; Preferences</p>
          </div>
          <button onClick={closeModal} aria-label="Close" className="p-1 text-ink hover:text-charcoal"><X className="w-5 h-5 stroke-[1.4]" /></button>
        </div>

        {user ? (
          <div className="p-6 space-y-5">
            <div className="p-4 bg-studio border border-hairline flex items-center gap-3.5">
              <div className="w-11 h-11 bg-ink text-white flex items-center justify-center text-sm font-semibold">{initialsOf(user)}</div>
              <div>
                <p className="text-sm font-semibold text-ink">{user.name || user.contact}</p>
                {user.name && <p className="text-[11px] text-charcoal">{user.contact}</p>}
                <p className="text-[11px] text-charcoal">Signed In • Gold Max Active</p>
              </div>
            </div>
            <button onClick={() => { logout(); showToast('Signed out'); }} className="w-full py-3 border border-ink text-ink text-[11px] uppercase tracking-[0.1em] font-semibold hover:bg-studio transition">Sign Out</button>
          </div>
        ) : (
          <div className="p-6">
            <div className="grid grid-cols-2 border border-hairline mb-5 text-[11px] uppercase tracking-[0.06em] font-medium">
              <button onClick={() => switchMethod('A')} className={`py-2.5 transition ${method === 'A' ? 'bg-ink text-white' : 'bg-white text-charcoal hover:text-ink'}`}>Option A: Password</button>
              <button onClick={() => switchMethod('B')} className={`py-2.5 transition ${method === 'B' ? 'bg-ink text-white' : 'bg-white text-charcoal hover:text-ink'}`}>Option B: Instant OTP</button>
            </div>
            <p className="text-[10px] uppercase tracking-[0.08em] text-muted mb-3">
              {mode === 'register' ? 'Register' : 'Sign in'} • Step {step} of {total} — {labels[step - 1]}
            </p>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); next(); }}>
              {step === 1 && (
                <>
                  {mode === 'register' && <input value={form.name} onChange={set('name')} type="text" placeholder="Full name" aria-label="Full name" className={input} />}
                  <input value={form.contact} onChange={set('contact')} type="text" placeholder="Mobile or Email" aria-label="Mobile or email" className={input} autoFocus />
                </>
              )}
              {method === 'A' && step === 2 && (
                <input value={form.password} onChange={set('password')} type="password" placeholder={mode === 'register' ? 'Create password (min 6 characters)' : 'Password'} aria-label="Password" className={input} autoFocus />
              )}
              {step === otpStep && (
                <>
                  <input value={form.otp} onChange={(e) => { setForm({ ...form, otp: e.target.value.replace(/\D/g, '').slice(0, 4) }); setError(''); }} type="text" inputMode="numeric" aria-label="OTP" className="w-full text-center tracking-[0.5em] text-lg font-semibold px-3 py-2.5 border border-line focus:border-ink focus:outline-none" />
                  <p className="text-[11px] text-muted text-center">Demo OTP: 4821 (no message is actually sent)</p>
                </>
              )}
              {error && <p className="text-[11px] text-red-600">{error}</p>}
              <button type="submit" className={primary}>
                {step === otpStep ? 'Verify & Sign In' : method === 'A' && step === 2 ? 'Send OTP' : 'Continue'}
              </button>
              {step > 1 && <button type="button" onClick={() => { setStep(step - 1); setError(''); }} className="w-full text-[11px] text-charcoal underline hover:text-ink">Back</button>}
            </form>

            <p className="text-[11px] text-charcoal text-center mt-5">
              {mode === 'signin' ? 'New to Lenskart?' : 'Already have an account?'}{' '}
              <button onClick={switchMode} className="underline font-medium text-ink">{mode === 'signin' ? 'Register' : 'Sign in'}</button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
