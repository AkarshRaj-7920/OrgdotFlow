'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Mail, RefreshCw, ShieldCheck } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator} from '@/components/ui/input-otp';

interface OTPVerificationProps {
    email: string;
    onVerify: (otp: string) => Promise<void> | void;
    onResend: () => Promise<void> | void;
    onBack: () => void;
}

export default function OTPVerification({ email, onVerify, onResend, onBack}: OTPVerificationProps) {
    const [otp, setOtp] = useState('');
    const [timeLeft, setTimeLeft] = useState(300);

    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Five-minute countdown
    useEffect(() => {
        if (timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft((current) => Math.max(0, current - 1));
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const formattedTime =
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const handleVerify = async () => {
        if (otp.length !== 6 || loading || timeLeft === 0) return;

        try {
            setLoading(true);
            setError('');
            setSuccess('');

            await onVerify(otp);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Invalid verification code. Please try again.'
            );
            setOtp('');
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        if (resending || timeLeft > 0) return;

        try {
            setResending(true);
            setError('');
            setSuccess('');

            await onResend();

            setOtp('');
            setTimeLeft(300);
            setSuccess('A new verification code has been sent.');
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Unable to resend the verification code.'
            );
        } finally {
            setResending(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-104"
        >
            {/* Back button */}
            <motion.button
                type="button"
                onClick={onBack}
                whileHover={{ x: -3 }}
                whileTap={{ scale: 0.96 }}
                className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition-colors hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-400"
            >
                <ArrowLeft size={15} />
                Back
            </motion.button>

            {/* Heading */}
            <div className="mb-7 flex flex-col justify-center items-center">
                <h1 className="text-[30px] font-bold tracking-tight text-slate-950 dark:text-white">
                    Verify your email.
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    We&#39;ve sent a 6-digit verification code to
                </p>

                <div className="mt-2 inline-flex max-w-full items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    <Mail size={14} className="shrink-0 text-amber-600 dark:text-amber-400" />
                    <span className="truncate">{email}</span>
                </div>
            </div>

            {/* OTP input */}
            <div className="space-y-5">
                <div className='flex flex-col justify-center items-center'>
                    <label className="mb-3 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Verification code
                    </label>

                    <InputOTP
                        maxLength={6}
                        value={otp}
                        onChange={(value) => {
                            setOtp(value);
                            setError('');
                            setSuccess('');
                        }}
                        disabled={loading || timeLeft === 0}
                        onComplete={handleVerify}
                    >
                        <InputOTPGroup className="gap-2">
                            {[0, 1, 2].map((index) => (
                                <InputOTPSlot
                                    key={index}
                                    index={index}
                                    className="h-13 w-12 rounded-xl border border-slate-200 bg-stone-50 text-lg font-bold text-slate-900 shadow-sm transition-all duration-200 data-[active=true]:border-amber-500 data-[active=true]:ring-4 data-[active=true]:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            ))}
                        </InputOTPGroup>

                        <InputOTPSeparator className="text-slate-300 dark:text-slate-600" />

                        <InputOTPGroup className="gap-2">
                            {[3, 4, 5].map((index) => (
                                <InputOTPSlot
                                    key={index}
                                    index={index}
                                    className="h-13 w-12 rounded-xl border border-slate-200 bg-stone-50 text-lg font-bold text-slate-900 shadow-sm transition-all duration-200 data-[active=true]:border-amber-500 data-[active=true]:ring-4 data-[active=true]:ring-amber-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            ))}
                        </InputOTPGroup>
                    </InputOTP>
                </div>

                {/* Countdown */}
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 dark:border-slate-700 dark:bg-slate-800/50">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <Clock3 size={15} />
                        {timeLeft > 0 ? 'Code expires in' : 'Code expired'}
                    </div>

                    <motion.span
                        key={formattedTime}
                        initial={{ opacity: 0.5, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`font-mono text-sm font-bold ${timeLeft <= 60
                                ? 'text-red-500'
                                : 'text-slate-900 dark:text-white'
                            }`}
                    >
                        {formattedTime}
                    </motion.span>
                </div>

                {/* Error and success */}
                <AnimatePresence mode="wait">
                    {error && (
                        <motion.p
                            key="error"
                            role="alert"
                            initial={{ opacity: 0, y: -5, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -5, height: 0 }}
                            className="overflow-hidden text-xs font-medium text-red-600 dark:text-red-400"
                        >
                            {error}
                        </motion.p>
                    )}

                    {success && (
                        <motion.p
                            key="success"
                            role="status"
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400"
                        >
                            <CheckCircle2 size={15} />
                            {success}
                        </motion.p>
                    )}
                </AnimatePresence>

                {/* Verify button */}
                <motion.button
                    type="button"
                    onClick={handleVerify}
                    disabled={otp.length !== 6 || loading || timeLeft === 0}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#14213D] text-sm font-semibold text-white shadow-lg shadow-[#14213D]/15 transition-all hover:bg-[#1D3155] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-amber-400 dark:text-[#14213D] dark:hover:bg-amber-300"
                >
                    {loading ? (
                        <>
                            <RefreshCw size={16} className="animate-spin" />
                            Verifying...
                        </>
                    ) : (
                        <>
                            Verify Email
                            <ArrowRight size={17} />
                        </>
                    )}
                </motion.button>

                {/* Resend */}
                <div className="flex flex-col items-center gap-2 pt-2">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        Didn&#39;t receive the email?
                    </p>

                    <motion.button
                        type="button"
                        onClick={handleResend}
                        disabled={timeLeft > 0 || resending}
                        whileHover={timeLeft === 0 ? { scale: 1.04 } : {}}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 transition-colors hover:text-amber-600 disabled:cursor-not-allowed disabled:text-slate-400 dark:text-amber-400 dark:hover:text-amber-300 dark:disabled:text-slate-600"
                    >
                        <RefreshCw
                            size={13}
                            className={resending ? 'animate-spin' : ''}
                        />

                        {resending
                            ? 'Sending...'
                            : timeLeft > 0
                                ? `Resend available in ${formattedTime}`
                                : 'Resend verification code'}
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}