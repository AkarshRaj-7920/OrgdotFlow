'use client';

import Link from 'next/link';
import { FormEvent, useMemo, useState } from 'react';
import { ArrowRight, Check, Code2, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import SignupVisual from './signup/SignupVisual';

export default function Signup() {
  const [password, setPassword] = useState('OrgFlow#2026');
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const requirements = useMemo(() => ({
    length: password.length >= 8,
    number: /\d/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  }), [password]);
  const score = Object.values(requirements).filter(Boolean).length;
  const strength = score === 3
    ? ['Strong', 'text-emerald-700 dark:text-emerald-400']
    : score === 2
      ? ['Good', 'text-amber-700 dark:text-amber-400']
      : ['Weak', 'text-red-600 dark:text-red-400'];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Please enter a valid work email address.');
    if (score < 3) return setError('Please meet all password requirements.');
    setError('');
    setSubmitted(true);
  }

  return (
    <div className="grid min-h-175 w-full grid-cols-1 lg:grid-cols-[55%_45%]">
      <section className="flex flex-col justify-center px-6 pb-8 pt-24 sm:px-10 lg:px-12">
        <div className="mx-auto w-full max-w-104">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">Get started for free</p>
          <h1 className="mt-1 text-[32px] font-bold leading-tight tracking-tight text-slate-950 dark:text-white">Create your account.</h1>
          <p className="mt-1.5 text-sm leading-5 text-slate-500 dark:text-slate-400">Start bringing your entire organization together with Org.Flow.</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Already have an account?
            <Link href="/auth/login" className="ml-2 font-medium text-amber-700 hover:underline dark:text-amber-400">Sign in</Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-2.5" noValidate>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-medium text-slate-800 dark:text-slate-200">
                First Name
                <input name="firstName" type="text" placeholder="Alex" autoComplete="given-name" required className="mt-1 h-9 w-full rounded-2xl border border-slate-200 bg-stone-50 px-3 text-sm outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
              </label>
              <label className="block text-xs font-medium text-slate-800 dark:text-slate-200">
                Last Name
                <input name="lastName" type="text" placeholder="Mercer" autoComplete="family-name" required className="mt-1 h-9 w-full rounded-2xl border border-slate-200 bg-stone-50 px-3 text-sm outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
              </label>
            </div>

            <label className="block text-xs font-medium text-slate-800 dark:text-slate-200">
              Work Email Address
              <span className="mt-1 flex h-9 items-center gap-2 rounded-2xl border border-slate-200 bg-stone-50 px-3 text-slate-500 transition focus-within:border-amber-500 focus-within:ring-4 focus-within:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800">
                <Mail size={15} aria-hidden="true" />
                <input name="email" type="email" defaultValue="alex.mercer@northstar.co" autoComplete="email" required className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none dark:text-slate-100" />
              </span>
            </label>

            <label className="block text-xs font-medium text-slate-800 dark:text-slate-200">
              Password
              <span className="mt-1 flex h-9 items-center gap-2 rounded-2xl border border-slate-200 bg-stone-50 px-3 text-slate-500 transition focus-within:border-amber-500 focus-within:ring-4 focus-within:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800">
                <LockKeyhole size={15} aria-hidden="true" />
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setSubmitted(false);
                    setError('');
                  }}
                  autoComplete="new-password"
                  required
                  className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="rounded p-1 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-white"
                >
                  {showPassword ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
                </button>
              </span>
              <span className="mt-2 block space-y-1.5">
                <span className="flex gap-1">
                  {[0, 1, 2].map((item) => (
                    <span
                      key={item}
                      className={`h-1 flex-1 rounded-full ${
                        item < score
                          ? score === 3
                            ? 'bg-emerald-600'
                            : score === 2
                              ? 'bg-amber-500'
                              : 'bg-red-500'
                          : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                    />
                  ))}
                </span>
                <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px]">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500 dark:text-slate-400">
                    <span className={`inline-flex items-center gap-1 ${requirements.length ? 'text-emerald-700 dark:text-emerald-400' : ''}`}><Check size={12} aria-hidden="true" />8+ chars</span>
                    <span className={`inline-flex items-center gap-1 ${requirements.number ? 'text-emerald-700 dark:text-emerald-400' : ''}`}><Check size={12} aria-hidden="true" />Number</span>
                    <span className={`inline-flex items-center gap-1 ${requirements.symbol ? 'text-emerald-700 dark:text-emerald-400' : ''}`}><Check size={12} aria-hidden="true" />Symbol</span>
                  </span>
                  <span className={`font-semibold ${strength[1]}`}>{strength[0]}</span>
                </span>
              </span>
            </label>

            <label className="flex items-start gap-2 pt-0.5 text-xs leading-5 text-slate-500 dark:text-slate-400">
              <input type="checkbox" defaultChecked required className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-amber-600 focus:ring-amber-500" />
              <span>
                I agree to the <Link href="#terms" className="font-medium text-slate-800 underline hover:text-amber-700 dark:text-slate-200 dark:hover:text-amber-400">Terms of Service</Link>
                {' '}and <Link href="#privacy" className="font-medium text-slate-800 underline hover:text-amber-700 dark:text-slate-200 dark:hover:text-amber-400">Privacy Policy</Link>.
              </span>
            </label>

            {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}

            {submitted && (
              <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                Account created! Launching your Org.Flow workspace.
              </p>
            )}

            <button type="submit" className="flex h-10 w-full items-center justify-center gap-2 rounded-2xl bg-navy px-4 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-amber-500/20 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300">
              Create Account <ArrowRight size={16} aria-hidden="true" />
            </button>

            <div className="flex items-center gap-3 py-1 text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
              Or continue with
              <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button type="button" className="flex h-9 items-center justify-center gap-2 rounded-2xl border border-slate-200 text-sm font-semibold transition hover:border-amber-500 dark:border-slate-700">
                <span className="font-bold text-red-500" aria-hidden="true">G</span>Google
              </button>
              <button type="button" className="flex h-9 items-center justify-center gap-2 rounded-2xl border border-slate-200 text-sm font-semibold transition hover:border-amber-500 dark:border-slate-700">
                <Code2 size={15} aria-hidden="true" />GitHub
              </button>
            </div>
          </form>

          <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">Your workspace starts here.</p>
        </div>
      </section>

      <SignupVisual />
    </div>
  );
}
