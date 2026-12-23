'use client';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { ArrowRight, Code2, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import LoginVisual from './login/LoginVisual';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '');
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return setError('Please enter a valid work email address.');
    if (!password) return setError('Please enter your password.');
    setError('');
    setSubmitted(true);
  }

  return (
    <div className="grid min-h-175 w-full grid-cols-1 lg:grid-cols-[45%_55%]">
      <LoginVisual />

      <section className="flex flex-col justify-center px-6 pb-10 pt-24 sm:px-10 lg:px-12">
        <div className="mx-auto w-full max-w-104">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">Welcome back</p>
          <h1 className="mt-1 text-[32px] font-bold leading-tight tracking-tight text-slate-950 dark:text-white">Sign in to Org.Flow.</h1>
          <p className="mt-1.5 text-sm leading-5 text-slate-500 dark:text-slate-400">Pick up right where your team left off.</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            New to Org.Flow?
            <Link href="/auth/signup" className="ml-2 font-medium text-amber-700 hover:underline dark:text-amber-400">Create an account</Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3" noValidate>
            <label className="block text-xs font-medium text-slate-800 dark:text-slate-200">
              Work Email Address
              <span className="mt-1 flex h-11 items-center gap-2.5 rounded-2xl border border-slate-200 bg-stone-50 px-3 text-slate-500 transition focus-within:border-amber-500 focus-within:ring-4 focus-within:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800">
                <Mail size={16} aria-hidden="true" />
                <input name="email" type="email" placeholder='alex.mercer@northstar.co' autoComplete="email" className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none dark:text-slate-100" />
              </span>
            </label>

            <label className="block text-xs font-medium text-slate-800 dark:text-slate-200">
              Password
              <span className="mt-1 flex h-11 items-center gap-2.5 rounded-2xl border border-slate-200 bg-stone-50 px-3 text-slate-500 transition focus-within:border-amber-500 focus-within:ring-4 focus-within:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800">
                <LockKeyhole size={16} aria-hidden="true" />
                <input name="password" type={showPassword ? 'text' : 'password'} placeholder="OrgFlow#2026" autoComplete="current-password" className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none dark:text-slate-100" />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="rounded p-1 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                </button>
              </span>
            </label>

            <div className="flex items-center justify-between pt-0.5 text-xs">
              <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded-full border-slate-300 text-amber-600 focus:ring-amber-500" />
                Remember me
              </label>
              <Link href="#forgot-password" className="font-medium text-amber-700 hover:underline dark:text-amber-400">Forgot password?</Link>
            </div>

            {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}

            {submitted &&
              <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                Signed in! Launching your Org.Flow workspace.
              </p>}

            <button type="submit" className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-navy px-4 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-amber-500/20 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300">
              Sign In <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>

          <div className="my-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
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
          <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">Protected by enterprise-grade encryption.</p>
        </div>
      </section>
    </div>
  );
}
