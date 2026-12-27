import { Notification, NotificationType } from "@/types/Dashboard/workspace";
import { ArrowRight, Bell, Clock3, LayoutGrid, Mail, Users } from "lucide-react";
import { useState } from "react";


const iconForNotification = (type: NotificationType) => type === 'member' ? Users : type === 'deadline' ? Clock3 : type === 'task' ? LayoutGrid : Mail;

const NotificationPanel = ({ notifications, onMarkAllRead }
    : {
        notifications: Notification[];
        onMarkAllRead: () => void
    }
) => {
    const [tab, setTab] = useState<'all' | 'unread'>('all');
    const shown = notifications.filter((item) => tab === 'all' || item.unread);

    return (

        <section
            id="notifications-section"
            className="overflow-hidden rounded-2xl border border-line/80 bg-card p-4 shadow-sm transition-colors duration-300 sm:p-5 dark:border-night-line dark:bg-night-card"
        >
            {/* Header */}
            <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                    <h2 className="font-display text-base font-bold tracking-tight text-ink dark:text-night-ink">
                        Notifications
                    </h2>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-brand/15 bg-amber-brand/10 px-2.5 py-1 text-[10px] font-bold text-amber-deep dark:border-amber-highlight/20 dark:bg-amber-highlight/10 dark:text-amber-highlight">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-brand dark:bg-amber-highlight" />
                        {notifications.filter((item) => item.unread).length} new
                    </span>
                </div>

                <button
                    type="button"
                    onClick={onMarkAllRead}
                    disabled={!notifications.some((item) => item.unread)}
                    className="shrink-0 text-[11px] font-semibold text-amber-deep transition-colors hover:text-amber-brand hover:underline disabled:cursor-not-allowed disabled:opacity-40 dark:text-amber-highlight dark:hover:text-amber-400"
                >
                    Mark all as read
                </button>
            </div>

            {/* Notification Tabs */}
            <div className="mb-4 flex rounded-xl border border-line bg-surface-card p-1 dark:border-night-line dark:bg-night-raise">
                <button
                    type="button"
                    onClick={() => setTab('all')}
                    className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 ${tab === 'all'
                            ? 'bg-[#191970] text-white shadow-sm dark:bg-amber-golden dark:text-[#252525]'
                            : 'text-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
                        }`}
                >
                    All
                    <span className="ml-1.5 opacity-70">
                        {notifications.length}
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() => setTab('unread')}
                    className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 ${tab === 'unread'
                            ? 'bg-[#191970] text-white shadow-sm dark:bg-amber-golden dark:text-[#252525]'
                            : 'text-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
                        }`}
                >
                    Unread
                    <span className="ml-1.5 opacity-70">
                        {notifications.filter((item) => item.unread).length}
                    </span>
                </button>
            </div>

            {/* Notification List */}
            <div className="space-y-2">
                {shown.map((item) => {
                    const Icon = iconForNotification(item.type);

                    const iconTone =
                        item.type === 'invite'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : item.type === 'deadline'
                                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                                : item.type === 'task'
                                    ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                                    : item.type === 'payment'
                                        ? 'bg-teal-500/10 text-teal-600 dark:text-teal-400'
                                        : 'bg-[#191970]/10 text-[#191970] dark:bg-amber-highlight/10 dark:text-amber-highlight';

                    return (
                        <div
                            key={item.id}
                            className={`group relative flex gap-3 rounded-xl border p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${item.unread
                                    ? 'border-amber-brand/20 bg-amber-brand/[0.035] hover:border-amber-brand/40 dark:border-amber-highlight/15 dark:bg-amber-highlight/[0.035]'
                                    : 'border-line/70 bg-surface-card hover:border-line dark:border-night-line dark:bg-night-raise dark:hover:border-night-muted/40'
                                }`}
                        >
                            {/* Category Icon */}
                            <div
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${iconTone}`}
                            >
                                <Icon size={16} strokeWidth={2} />
                            </div>

                            {/* Notification Content */}
                            <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                    <p className="text-xs leading-relaxed text-ink dark:text-night-ink">
                                        {item.title}{' '}
                                        <strong className="font-bold">
                                            {item.emphasis}
                                        </strong>
                                    </p>

                                    {item.unread && (
                                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-brand shadow-[0_0_8px_rgba(217,119,6,0.35)] dark:bg-amber-highlight" />
                                    )}
                                </div>

                                <p className="mt-1.5 text-[10px] leading-relaxed text-muted dark:text-night-muted">
                                    {item.context}
                                    <span className="mx-1 opacity-50">·</span>
                                    {item.time}
                                </p>

                                {/* Invitation Actions */}
                                {item.type === 'invite' && (
                                    <div className="mt-3 flex items-center gap-2">
                                        <button
                                            type="button"
                                            className="rounded-lg bg-[#191970] px-3 py-1.5 text-[10px] font-semibold text-white transition-all hover:bg-[#25258B] active:scale-95 dark:bg-amber-golden dark:text-[#252525] dark:hover:bg-amber-highlight"
                                        >
                                            Accept
                                        </button>

                                        <button
                                            type="button"
                                            className="rounded-lg border border-line bg-card px-3 py-1.5 text-[10px] font-semibold text-muted transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600 dark:border-night-line dark:bg-night-card dark:text-night-muted dark:hover:border-red-900 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                                        >
                                            Decline
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}

                {/* Empty State */}
                {shown.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line py-10 text-center dark:border-night-line">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#191970]/10 text-[#191970] dark:bg-amber-highlight/10 dark:text-amber-highlight">
                            <Bell size={20} />
                        </div>

                        <p className="mt-3 text-sm font-semibold text-ink dark:text-night-ink">
                            You&#39;re all caught up!
                        </p>

                        <p className="mt-1 text-xs text-muted dark:text-night-muted">
                            No notifications to show right now.
                        </p>
                    </div>
                )}
            </div>

            {/* View All */}
            <button
                type="button"
                className="group mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface-card text-xs font-semibold text-ink transition-all duration-200 hover:border-amber-brand/40 hover:bg-amber-brand/5 dark:border-night-line dark:bg-night-raise dark:text-night-ink dark:hover:border-amber-highlight/30 dark:hover:bg-amber-highlight/5"
            >
                View all notifications

                <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                />
            </button>
        </section>

    )
}

export default NotificationPanel
