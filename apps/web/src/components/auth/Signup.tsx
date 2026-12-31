'use client';
import Link from 'next/link';
import { FormEvent, useMemo, useState } from 'react';
import { ArrowRight, Check, Code2, Eye, EyeOff, Loader2, LockKeyhole, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SignupVisual from './signup/SignupVisual';
import OTPVerification from './OTPVerification';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

type AuthStep = 'credentials' | 'verification';

export default function Signup() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [authStep, setAuthStep] = useState<AuthStep>('credentials');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const [signupEmail, setSignupEmail] = useState('');

  const requirements = useMemo(() => ({
    length: password.length >= 8,
    number: /\d/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  }), [password]);

  const score = Object.values(requirements).filter(Boolean).length;

  const strength = score === 3 ? ['Strong', 'text-emerald-700 dark:text-emerald-400'] : score === 2 ? ['Good', 'text-amber-700 dark:text-amber-400'] : ['Weak', 'text-red-600 dark:text-red-400'];

  const router = useRouter();

  // Submit Handler
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const firstName = String(form.get('firstName') ?? '').trim();
    const lastName = String(form.get('lastName') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '');

    if (!firstName) {
      return setError('Please enter your first and last name.');
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Please enter a valid work email address.');

    if (score < 3) return setError('Please meet all password requirements.');

    setError('');
    setIsVerifying(true);

    try {
      // API Call here.
      const { data, error } = await authClient.signUp.email({
        name: [firstName, lastName].filter(Boolean).join(' '),
        email,
        password,
        firstname: firstName,
        ...(lastName ? { lastname: lastName } : {}),
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!data) {
        throw new Error('Signup failed. Please try again.');
      }

      // The API should create a pending signup and send an OTP.
      setSignupEmail(email);
      setSubmitted(true);
      setAuthStep('verification');

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsVerifying(false);
    }
  }

  return (
    <div className="grid min-h-175 w-full grid-cols-1 lg:grid-cols-[55%_45%]">
      <section className="relative flex flex-col justify-center overflow-hidden px-6 pb-10 pt-24 sm:px-10 lg:px-12">

        <AnimatePresence mode="wait" initial={false}>
          {authStep === 'credentials' ? (
            <motion.div
              key="signup"
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -35 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto w-full max-w-104"
            >
              {/* Heading */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >

                <h1 className="text-[32px] font-bold leading-tight tracking-tight text-slate-950 dark:text-white">
                  Create your account.
                </h1>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Start bringing your entire organization together with Org.Flow.
                  Already have an account?
                  <Link
                    href="/auth/login"
                    className="ml-2 font-semibold text-amber-700 transition-colors hover:text-amber-600 hover:underline dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    Sign in
                  </Link>
                </p>
              </motion.div>

              {/* Signup form */}
              <motion.form
                onSubmit={handleSubmit}
                noValidate
                className="mt-5 space-y-3.5"
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                {/* Name fields */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="grid grid-cols-2 gap-3"
                >
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    First Name
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      name="firstName"
                      type="text"
                      placeholder="Alex"
                      autoComplete="given-name"
                      required
                      className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 text-sm text-slate-900 outline-none transition-all duration-500 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400 dark:focus:bg-slate-800"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Last Name
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      name="lastName"
                      type="text"
                      placeholder="Mercer"
                      autoComplete="family-name"
                      className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 text-sm text-slate-900 outline-none transition-all duration-500 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400 dark:focus:bg-slate-800"
                    />
                  </label>
                </motion.div>

                {/* Email */}
                <motion.label
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Work Email Address

                  <motion.span
                    whileFocus={{ scale: 1.005 }}
                    className="mt-1.5 flex h-11 items-center gap-2.5 rounded-xl border border-slate-200 bg-stone-50 px-3 text-slate-400 transition-all duration-500 focus-within:border-amber-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:border-amber-400 dark:focus-within:bg-slate-800"
                  >
                    <Mail size={16} aria-hidden="true" />

                    <input
                      name="email"
                      type="email"
                      placeholder="alex.mercer@northstar.co"
                      autoComplete="email"
                      required
                      className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
                    />
                  </motion.span>
                </motion.label>

                {/* Password */}
                <motion.label
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors duration-500"
                >
                  Password

                  <span className="mt-1.5 flex h-11 items-center gap-2.5 rounded-xl border border-slate-200 bg-stone-50 px-3 text-slate-400 transition-all duration-500 focus-within:border-amber-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:border-amber-400 dark:focus-within:bg-slate-800">
                    <LockKeyhole size={16} aria-hidden="true" />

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
                      placeholder="Create a strong password"
                      className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
                    />

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:hover:bg-slate-700 dark:hover:text-white"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={showPassword ? 'hide' : 'show'}
                          initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
                          animate={{ opacity: 1, rotate: 0, scale: 1 }}
                          exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
                          transition={{ duration: 0.15 }}
                          className="block"
                        >
                          {showPassword ? (
                            <EyeOff size={16} aria-hidden="true" />
                          ) : (
                            <Eye size={16} aria-hidden="true" />
                          )}
                        </motion.span>
                      </AnimatePresence>
                    </motion.button>
                  </span>

                  {/* Password strength */}
                  <div className="mt-3 space-y-2">
                    <div className="flex gap-1.5">
                      {[0, 1, 2].map((item) => (
                        <div
                          key={item}
                          className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700 transition-colors duration-500"
                        >
                          <motion.div
                            initial={false}
                            animate={{
                              scaleX: item < score ? 1 : 0,
                              backgroundColor:
                                score === 3
                                  ? '#059669'
                                  : score === 2
                                    ? '#F59E0B'
                                    : '#EF4444',
                            }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            style={{ transformOrigin: 'left' }}
                            className="h-full w-full rounded-full"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        {[
                          { label: '8+ chars', valid: requirements.length },
                          { label: 'Number', valid: requirements.number },
                          { label: 'Symbol', valid: requirements.symbol },
                        ].map((requirement) => (
                          <motion.span
                            key={requirement.label}
                            layout
                            className={`inline-flex items-center gap-1 text-[10px] font-medium transition-colors duration-200 ${requirement.valid
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-400 dark:text-slate-500'
                              }`}
                          >
                            <motion.span
                              animate={{
                                scale: requirement.valid ? 1 : 0.85,
                              }}
                              className="flex"
                            >
                              <Check size={12} aria-hidden="true" />
                            </motion.span>
                            {requirement.label}
                          </motion.span>
                        ))}
                      </div>

                      <motion.span
                        key={strength[0]}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-[11px] font-bold ${strength[1]}`}
                      >
                        {strength[0]}
                      </motion.span>
                    </div>
                  </div>
                </motion.label>

                {/* Terms */}
                <motion.label
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-5 text-slate-500 dark:text-slate-400"
                >
                  <input
                    type="checkbox"
                    defaultChecked
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-amber-600 focus:ring-amber-500 dark:border-slate-600 dark:bg-slate-800"
                  />

                  <span>
                    I agree to the{' '}
                    <Link
                      href="#terms"
                      className="font-semibold text-slate-800 underline decoration-slate-300 underline-offset-2 transition hover:text-amber-700 dark:text-slate-200 dark:hover:text-amber-400"
                    >
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="#privacy"
                      className="font-semibold text-slate-800 underline decoration-slate-300 underline-offset-2 transition hover:text-amber-700 dark:text-slate-200 dark:hover:text-amber-400"
                    >
                      Privacy Policy
                    </Link>.
                  </span>
                </motion.label>

                {/* Error and success feedback */}
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.p
                      key="error"
                      role="alert"
                      initial={{ opacity: 0, height: 0, y: -5 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -5 }}
                      className="overflow-hidden text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  whileHover={{ y: -2, scale: 1.005 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  disabled={isVerifying}
                  className="group relative mt-2 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1E40AF] px-4 text-sm font-semibold text-white shadow-lg shadow-[#14213D]/15 transition-colors duration-500 hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/20 dark:bg-amber-400 dark:text-[#14213D] dark:shadow-amber-500/10 dark:hover:bg-amber-300"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Sending verification code...
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Create Account</span>

                      <motion.span
                        className="relative z-10"
                        initial={false}
                        whileHover={{ x: 4 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      >
                        <ArrowRight size={17} aria-hidden="true" />
                      </motion.span>

                      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover:translate-x-full" />
                    </>
                  )}

                </motion.button>

                {/* Social divider */}
                <div className="flex items-center gap-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500 transition-colors duration-500">
                  <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700 transition-colors duration-500" />
                  Or continue with
                  <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700 transition-colors duration-500" />
                </div>

                {/* Social buttons */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Google', icon: 'G' },
                    { label: 'GitHub', icon: 'github' },
                  ].map((provider) => (
                    <motion.button
                      key={provider.label}
                      type="button"
                      whileHover={{ y: -2, borderColor: '#D97706' }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/70 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-500 hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {provider.icon === 'G' ? (
                        <span className="font-bold text-red-500">G</span>
                      ) : (
                        <Code2 size={16} />
                      )}
                      {provider.label}
                    </motion.button>
                  ))}
                </div>
              </motion.form>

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
              className="mx-auto w-full max-w-104"
            >

              {isRedirecting ? (
                <div className="flex min-h-100 flex-col items-center justify-center gap-4">
                  <Loader2 className="h-10 w-10 animate-spin" />
                  <p className="text-sm font-medium">
                    Verification successful! Redirecting to your workspace...
                  </p>
                </div>
              ) : (
                <OTPVerification
                  email={signupEmail}

                  onVerify={
                    async (otp) => {
                      setIsRedirecting(true);

                      try {
                        const { error } = await authClient.emailOtp.verifyEmail({
                          email: signupEmail,
                          otp,
                        });

                        if (error) {
                          throw new Error(error.message);
                        }

                        // Email verified successfully
                        router.push('/dashboard');
                      } catch (error) {
                        setIsRedirecting(false);
                        throw error;
                      }
                    }}

                  onResend={async () => {
                    const { error } = await authClient.emailOtp.sendVerificationOtp({
                      email: signupEmail,
                      type: 'email-verification',
                    });

                    if (error) {
                      throw new Error(error.message);
                    }
                  }}

                  onBack={() => setAuthStep('credentials')}
                />
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </section>

      {/* Main Signup Visual */}
      <SignupVisual />
    </div>
  );
}
