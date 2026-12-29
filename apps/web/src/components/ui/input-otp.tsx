'use client';

import * as React from 'react';
import {
    OTPInput,
    OTPInputContext,
} from 'input-otp';

import { Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

function InputOTP({
    className,
    containerClassName,
    ...props
}: React.ComponentProps<typeof OTPInput> & {
    containerClassName?: string;
}) {
    return (
        <OTPInput
            data-slot="input-otp"
            containerClassName={cn(
                'flex items-center gap-2 has-[:disabled]:opacity-50',
                containerClassName
            )}
            className={cn(
                'disabled:cursor-not-allowed',
                className
            )}
            {...props}
        />
    );
}

function InputOTPGroup({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="input-otp-group"
            className={cn(
                'flex items-center gap-2',
                className
            )}
            {...props}
        />
    );
}

function InputOTPSlot({
    index,
    className,
    ...props
}: React.ComponentProps<'div'> & {
    index: number;
}) {
    const inputOTPContext = React.useContext(OTPInputContext);

    const {
        char,
        hasFakeCaret,
        isActive,
    } = inputOTPContext.slots[index];

    return (
        <div
            data-slot="input-otp-slot"
            data-active={isActive}
            className={cn(
                'relative flex h-13 w-12 items-center justify-center',
                'rounded-xl border border-slate-200 bg-stone-50',
                'text-lg font-bold text-slate-900 shadow-sm',
                'transition-all duration-200',
                'dark:border-slate-700 dark:bg-slate-800 dark:text-white',
                'data-[active=true]:border-amber-500',
                'data-[active=true]:ring-4',
                'data-[active=true]:ring-amber-500/10',
                className
            )}
            {...props}
        >
            {char}

            {hasFakeCaret && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="h-5 w-px animate-pulse bg-amber-600 dark:bg-amber-400" />
                </div>
            )}
        </div>
    );
}

function InputOTPSeparator({
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="input-otp-separator"
            role="separator"
            {...props}
        >
            <Minus
                size={16}
                className="text-slate-300 dark:text-slate-600"
            />
        </div>
    );
}

export {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
    InputOTPSeparator,
};