'use client';
import { Bell, FolderOpen, Grid2X2, Mail } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';

// Import Components
import HeaderDshbrd from './HeaderDshbrd';
import StatCard from './StatCard';

// Types
import { Notification, User, Workspace } from '@/types/Dashboard/workspace';
import WorkspaceSection from './WorkspaceSection';
import NotificationPanel from './NotificationPanel';
import ActivityPanel from './ActivityPanel';
import QuickActions from './QuickActions';
import CreateWorkspaceModal from './CreateWorkspaceModal';

// Dummy Data
const user: User = { name: 'Alex Mercer', role: 'VP of Operations', email: 'alex.mercer@orgflow.io', initials: 'AM' };

const initialWorkspaces: Workspace[] = [
    { id: 'product', initials: 'PE', name: 'Product & Engineering', organization: 'Acme Global Holdings', category: 'owned', description: 'Core roadmap, sprint velocity, and release pipelines across 4 squads.', members: 18, projects: 9, lastActive: '2m ago', recent: 1, status: 'Active', accent: 'amber' },
    { id: 'revenue', initials: 'RG', name: 'Revenue & GTM Ops', organization: 'Acme Global Holdings', category: 'owned', description: 'Enterprise pipeline forecasting, Q1 renewals, and partner enablement.', members: 12, projects: 6, lastActive: '14m ago', recent: 2, status: 'Active', accent: 'midnight', featured: true },
    { id: 'strategy', initials: 'ES', name: 'Executive Strategy', organization: 'Northstar Ventures', category: 'shared', description: 'Board reporting, quarterly OKRs, and cross-org resource allocation.', members: 7, projects: 4, lastActive: '1h ago', recent: 3, status: 'Shared', accent: 'sky' },
    { id: 'design', initials: 'DS', name: 'Design Systems & Brand', organization: 'Acme Global Holdings', category: 'owned', description: 'Component kit tokens, typography guidelines, and marketing assets.', members: 9, projects: 3, lastActive: '3h ago', recent: 4, status: 'Active', accent: 'plain' },
    { id: 'finance', initials: 'FC', name: 'Finance & Compliance', organization: 'Acme Global Holdings', category: 'shared', description: 'Automated invoicing, vendor audits, and SOC 2 readiness.', members: 5, projects: 2, lastActive: 'Yesterday', recent: 5, status: 'Review', accent: 'plain' },
];

const initialNotifications: Notification[] = [
    { id: 'maya', type: 'member', title: 'Maya Lin joined', emphasis: 'Product & Engineering', context: 'Product & Engineering', time: '4m ago', unread: true },
    { id: 'roadmap', type: 'deadline', title: 'Q1 Launch Roadmap', emphasis: 'deadline in 2 days', context: 'Revenue & GTM Ops', time: '28m ago', unread: true },
    { id: 'sso', type: 'task', title: 'Assigned to you:', emphasis: 'Review SSO Spec', context: 'Product & Engineering', time: '1h ago', unread: true },
    { id: 'invoice', type: 'payment', title: 'Invoice', emphasis: '#INV-4092 ($2,400) paid', context: 'Finance & Compliance', time: '3h ago', unread: true },
    { id: 'northstar', type: 'invite', title: 'Invitation to', emphasis: 'Northstar Labs', context: 'Organization Update', time: 'Yesterday', unread: false },
];

export default function Dashboard() {
    const [workspaces, setWorkspaces] = useState(initialWorkspaces);
    const [notifications, setNotifications] = useState(initialNotifications);
    const [modalOpen, setModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const unreadCount = notifications.filter((item) => item.unread).length;
    const createWorkspace = (name: string, description: string) => {
        setWorkspaces((current) => [
            {
                id: `workspace-${Date.now()}`,
                initials: name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
                name,
                organization: 'Acme Global Holdings',
                category: 'owned',
                description: description || 'A new workspace for your team and initiatives.',
                members: 1,
                projects: 0,
                lastActive: 'Just now',
                recent: 0,
                status: 'Active',
                accent: 'plain'
            }, ...current]
        ); setModalOpen(false);
    };

    const pageVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.08,
            },
        },
    };

    const sectionVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: 'easeOut' as const,
            },
        },
    };

    const kpiContainerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.08,
            },
        },
    };

    const kpiVariants = {
        hidden: { opacity: 0, y: 14, scale: 0.96 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.4,
                ease: 'easeOut' as const,
            },
        },
    };


    return (
        <MotionConfig reducedMotion="user">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="hub-canvas min-h-screen"
            >
                {/* HEADER */}
                <HeaderDshbrd
                    onCreate={() => setModalOpen(true)}
                    user={user}
                />

                <motion.main
                    variants={pageVariants}
                    initial="hidden"
                    animate="visible"
                    className="mx-auto max-w-340 space-y-6 px-4 py-6 sm:px-6 sm:py-7"
                >
                    {/* WELCOME + KPI SECTION */}
                    <motion.section
                        variants={sectionVariants}
                        className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
                    >
                        {/* WELCOME CONTENT */}
                        <motion.div
                            variants={sectionVariants}
                            className="min-w-0"
                        >
                            <motion.div
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.45, delay: 0.15 }}
                                className="eyebrow"
                            >
                                <motion.span
                                    animate={{
                                        scale: [1, 1.25, 1],
                                        opacity: [0.7, 1, 0.7],
                                    }}
                                    transition={{
                                        duration: 2.5,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                    }}
                                />
                                Business Operating System
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="font-display text-3xl font-bold tracking-tight text-ink dark:text-night-ink sm:text-4xl"
                            >
                                Welcome back,{' '}
                                <motion.span
                                    initial={{ opacity: 0, x: 8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.45, delay: 0.35 }}
                                    className="inline-block text-amber-deep dark:text-amber-highlight"
                                >
                                    Alex!
                                </motion.span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.4 }}
                                className="mt-1 text-sm text-muted dark:text-night-muted"
                            >
                                Here&#39;s an overview of your workspaces and recent activity.
                            </motion.p>
                        </motion.div>

                        {/* KPI CARDS */}
                        <motion.div
                            variants={kpiContainerVariants}
                            className="kpi-grid h-full lg:w-180"
                        >
                            <motion.div variants={kpiVariants}>
                                <StatCard
                                    label="Workspaces"
                                    value={workspaces.length}
                                    icon={Grid2X2}
                                />
                            </motion.div>

                            <motion.div variants={kpiVariants}>
                                <StatCard
                                    label="Active Projects"
                                    value={24}
                                    icon={FolderOpen}
                                    tone="blue"
                                />
                            </motion.div>

                            <motion.div variants={kpiVariants}>
                                <StatCard
                                    label="Invitations"
                                    value={2}
                                    icon={Mail}
                                    tone="green"
                                />
                            </motion.div>

                            <motion.div variants={kpiVariants}>
                                <StatCard
                                    label="Unread Alerts"
                                    value={unreadCount}
                                    icon={Bell}
                                />
                            </motion.div>
                        </motion.div>
                    </motion.section>

                    {/* MAIN DASHBOARD GRID */}
                    <motion.div
                        variants={sectionVariants}
                        className="main-grid"
                    >

                        {/* LEFT COLUMN */}
                        <div className="space-y-6">
                            <motion.div variants={sectionVariants}>
                                <WorkspaceSection
                                    workspaces={workspaces}
                                    onCreate={() => setModalOpen(true)}
                                    searchQuery={searchQuery}
                                />
                            </motion.div>

                            <motion.div variants={sectionVariants}>
                                <QuickActions
                                    onCreate={() => setModalOpen(true)}
                                />
                            </motion.div>
                        </div>

                        {/* RIGHT COLUMN */}
                        <aside className="space-y-6">
                            <motion.div variants={sectionVariants}>
                                <NotificationPanel
                                    notifications={notifications}
                                    onMarkAllRead={() =>
                                        setNotifications((current) =>
                                            current.map((item) => ({
                                                ...item,
                                                unread: false,
                                            }))
                                        )
                                    }
                                />
                            </motion.div>

                            <motion.div variants={sectionVariants}>
                                <ActivityPanel />
                            </motion.div>
                        </aside>
                    </motion.div>
                </motion.main>

                {/* CREATE WORKSPACE MODAL */}
                <AnimatePresence>
                    {modalOpen && (
                        <motion.div
                            key="create-workspace-modal"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <CreateWorkspaceModal
                                open={modalOpen}
                                onClose={() => setModalOpen(false)}
                                onCreate={createWorkspace}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </MotionConfig>

    );
}
