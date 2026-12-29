'use client';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { ArrowRight, Code2, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LoginVisual from './login/LoginVisual';
import OTPVerification from './OTPVerification';

type AuthStep = 'credentials' | 'verification';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [authStep, setAuthStep] = useState<AuthStep>('credentials');
  const [loginEmail, setLoginEmail] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '');

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return setError('Please enter a valid work email address.');

    if (!password) return setError('Please enter your password.');

    setError('');
    setSubmitted(true);

    try {
      // TODO: Call your login API.
      // Backend should validate credentials and send an OTP.
      setLoginEmail(email);
      setAuthStep('verification');
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsVerifying(false);
    }
  }

  return (
    <div className="grid min-h-175 w-full grid-cols-1 lg:grid-cols-[45%_55%]">
      {/* Main Visual part of SignIn page */}
      <LoginVisual />

      <section className="relative flex flex-col justify-center px-6 pb-10 pt-24 sm:px-10 lg:px-12">
        <AnimatePresence mode="wait" initial={false}>
          {authStep === 'credentials' ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -35 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    staggerChildren: 0.09,
                    delayChildren: 0.15,
                  },
                },
              }}
              className="mx-auto w-full max-w-105"
            >
              {/* Heading */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-sky-500/10 px-3 py-1.5 dark:border-amber-400/20 dark:bg-amber-400/10 transition-colors duration-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-amber-300">
                    Welcome back
                  </p>
                </div>

                <h1 className="text-[32px] font-bold leading-tight tracking-[-1.2px] text-slate-950 dark:text-white sm:text-[36px]">
                  Sign in to Org.Flow<span className="text-amber-500">.</span>
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Pick up right where your team left off.
                </p>

                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  New to Org.Flow?
                  <Link
                    href="/auth/signup"
                    className="ml-1.5 font-semibold text-amber-700 decoration-amber-500/40 underline-offset-4 transition-all hover:text-amber-600 hover:underline dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    Create an account
                  </Link>
                </p>
              </motion.div>

              {/* Sign-in form */}
              <motion.form
                onSubmit={handleSubmit}
                noValidate
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="mt-7 space-y-4"
              >
                {/* Email */}
                <motion.label
                  whileFocus={{ scale: 1.005 }}
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Work Email Address

                  <div className="group mt-2 flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 transition-all duration-500 focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-600/5 dark:border-slate-700 dark:bg-slate-800/70 dark:focus-within:border-amber-400 dark:focus-within:bg-slate-800">
                    <Mail
                      size={17}
                      className="shrink-0 text-slate-400 transition-colors duration-500 group-focus-within:text-blue-600 dark:group-focus-within:text-amber-400"
                      aria-hidden="true"
                    />

                    <input
                      name="email"
                      type="email"
                      placeholder="alex.mercer@northstar.co"
                      autoComplete="email"
                      className="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                    />
                  </div>
                </motion.label>

                {/* Password */}
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Password
                  <div className="group mt-2 flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 transition-all duration-500 focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-600/5 dark:border-slate-700 dark:bg-slate-800/70 dark:focus-within:border-amber-400 dark:focus-within:bg-slate-800">
                    <LockKeyhole
                      size={17}
                      className="shrink-0 text-slate-400 transition-colors duration-500 group-focus-within:text-blue-600 dark:group-focus-within:text-amber-400"
                      aria-hidden="true"
                    />

                    <input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                    />

                    <motion.button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      whileTap={{ scale: 0.85 }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:bg-slate-700 dark:hover:text-white"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={showPassword ? 'visible' : 'hidden'}
                          initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
                          animate={{ opacity: 1, rotate: 0, scale: 1 }}
                          exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
                          transition={{ duration: 0.16 }}
                        >
                          {showPassword ? (
                            <EyeOff size={17} aria-hidden="true" />
                          ) : (
                            <Eye size={17} aria-hidden="true" />
                          )}
                        </motion.span>
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </label>

                {/* Remember me and forgot password */}
                <div className="flex items-center justify-between pt-1 text-xs">
                  <label className="flex cursor-pointer items-center gap-2.5 text-slate-600 dark:text-slate-400">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 dark:accent-amber-600 focus:ring-amber-500 dark:border-slate-600 transition-colors duration-500"
                    />
                    Remember me
                  </label>

                  <Link
                    href="#forgot-password"
                    className="font-semibold text-amber-700 transition-colors hover:text-amber-600 hover:underline dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    Forgot password?
                  </Link>
                </div>

                {/* Error message */}
                <AnimatePresence initial={false}>
                  {error && (
                    <motion.p
                      role="alert"
                      initial={{ opacity: 0, height: 0, y: -5 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -5 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden rounded-xl border border-red-200 bg-red-50 px-3.5 py-1.5 text-xs font-medium text-red-600 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-400"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Success message */}
                {/* <AnimatePresence initial={false}>
              {submitted && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, height: 0, y: -5 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300"
                >
                  Signed in! Launching your Org.Flow workspace.
                </motion.p>
              )}
            </AnimatePresence> */}

                {/* Submit button */}
                <motion.button
                  type="submit"
                  whileHover={{ y: -2, scale: 1.005 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  className="group relative mt-2 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1E40AF] px-4 text-sm font-semibold text-white shadow-lg shadow-[#14213D]/15 transition-colors duration-500 hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/20 dark:bg-amber-400 dark:text-navy dark:shadow-amber-500/10 dark:hover:bg-amber-300"
                >
                  <span className="relative z-10">Sign In</span>

                  <motion.span
                    className="relative z-10"
                    initial={false}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  >
                    <ArrowRight size={17} aria-hidden="true" />
                  </motion.span>

                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover:translate-x-full" />
                </motion.button>
              </motion.form>

              {/* Social login divider */}
              <motion.div
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 },
                }}
                className="my-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500"
              >
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                Or continue with
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
              </motion.div>

              {/* Social login buttons */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="grid grid-cols-2 gap-3"
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -2, borderColor: '#D97706' }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/60 text-sm font-semibold text-slate-700 transition-colors duration-500 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200"
                >
                  <span className="text-base font-bold text-red-500" aria-hidden="true">
                    G
                  </span>
                  Google
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2, borderColor: '#D97706' }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/60 text-sm font-semibold text-slate-700 transition-colors duration-500 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200"
                >
                  <Code2 size={16} aria-hidden="true" />
                  GitHub
                </motion.button>
              </motion.div>

              {/* Security note */}
              <motion.div
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 },
                }}
                className="mt-5 flex items-center justify-center gap-2 text-center"
              >
                <LockKeyhole
                  size={13}
                  className="text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Protected by enterprise-grade encryption.
                </p>
              </motion.div>

            </motion.div>
          ) : (
            <motion.div
              key="verification"
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 35 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto w-full max-w-105"
            >

              <OTPVerification
                email={loginEmail}
                onVerify={async (otp) => {
                  console.log('Verify login OTP:', otp);

                  // Backend verification will go here.
                }}
                onResend={async () => {
                  console.log('Resend login OTP');

                  // Backend resend will go here.
                }}
                onBack={() => setAuthStep('credentials')}
              />

            </motion.div>

          )}
        </AnimatePresence>
      </section>

    </div>
  );
}
