'use client';
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LayoutGrid, Menu, Moon, Plus, Search, Settings, Sun } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';

// Import Custom Hooks
import { useTheme } from "@/hooks/useTheme";

// Import Components
import BrandLogo from "../others/BrandLogo";
import IconButton from "./IconButton";

const HeaderDshbrd = ({ onCreate, searchQuery = '', onSearch = () => undefined, user }: {
    onCreate: () => void;
    searchQuery?: string;
    onSearch?: (value: string) => void;
    user: { initials: string; name: string; role: string; email: string }
}) => {
    void searchQuery;
    void onSearch;

    const [openMenu, setOpenMenu] = useState<'org' | 'profile' | null>(null);
    const [searchOpen, setSearchOpen] = useState(false);
    const { darkMode, toggleTheme } = useTheme();
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const close = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenu(null)
            };
        };
        document.addEventListener('mousedown', close);
        return () => document.removeEventListener('mousedown', close);
    }, []);

    return (

        <MotionConfig reducedMotion="user">
            <motion.header
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="sticky top-0 z-30 border-b border-line/80 bg-card/85 backdrop-blur-2xl dark:border-night-line/80 dark:bg-night-card/85 transition-colors duration-3  00"
            >
                <div className="mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
                    {/* LEFT SECTION */}
                    <div
                        className="flex min-w-0 items-center gap-3 sm:gap-4"
                        ref={menuRef}
                    >
                        <motion.span
                            whileHover={{ scale: 1.03 }}
                            transition={{ duration: 0.2 }}
                            className="pointer-events-none"
                        >
                            <BrandLogo />
                        </motion.span>

                        <div className="hidden h-5 w-px bg-line sm:block dark:bg-night-line" />

                        {/* ORGANIZATION SELECTOR */}
                        <div className="relative hidden sm:block">
                            <motion.button
                                type="button"
                                whileHover={{ y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() =>
                                    setOpenMenu(openMenu === 'org' ? null : 'org')
                                }
                                className="pill-button max-w-57.5 transition-all duration-200"
                            >
                                <span className="truncate">Organization Name</span>
                                <ChevronDown size={14} className="ml-1 shrink-0" />
                            </motion.button>
                        </div>

                        {/* SLIDING SEARCH */}
                        <div className="relative flex items-center">
                            <motion.button
                                type="button"
                                aria-label={searchOpen ? 'Close search' : 'Open search'}
                                aria-expanded={searchOpen}
                                onClick={() => setSearchOpen(!searchOpen)}
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.9 }}
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-variant hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
                            >
                                <Search size={18} />
                            </motion.button>

                            <AnimatePresence initial={false}>
                                {searchOpen && (
                                    <motion.label
                                        initial={{ width: 0, opacity: 0, x: -8 }}
                                        animate={{ width: 290, opacity: 1, x: 0 }}
                                        exit={{ width: 0, opacity: 0, x: -8 }}
                                        transition={{
                                            width: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                                            opacity: { duration: 0.2 },
                                            x: { duration: 0.25 }
                                        }}
                                        className="relative ml-1 hidden overflow-hidden sm:block"
                                    >
                                        <input
                                            autoFocus
                                            aria-label="Search workspaces, projects, or people"
                                            placeholder="Search workspaces, projects, or people..."
                                            className="field h-10 w-full rounded-full px-5"
                                        />
                                    </motion.label>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* RIGHT SECTION */}
                    <div
                        className="flex items-center gap-1.5 sm:gap-2.5"
                        ref={menuRef}
                    >

                        {/* CREATE WORKSPACE */}
                        <motion.button
                            type="button"
                            onClick={onCreate}
                            whileHover={{
                                y: -2,
                                boxShadow: '0 7px 18px rgba(217, 119, 6, 0.18)'
                            }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2 }}
                            className="primary-button hidden h-9 sm:inline-flex"
                        >
                            <Plus size={17} />
                            <span>Create Workspace</span>
                        </motion.button>

                        {/* ANIMATED THEME SWITCH */}
                        <IconButton
                            label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                            onClick={toggleTheme}
                        >
                            <span className="relative flex h-5 w-5 items-center justify-center">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.span
                                        key={darkMode ? 'sun' : 'moon'}
                                        initial={{
                                            opacity: 0,
                                            rotate: darkMode ? -90 : 90,
                                            scale: 0.5
                                        }}
                                        animate={{
                                            opacity: 1,
                                            rotate: 0,
                                            scale: 1
                                        }}
                                        exit={{
                                            opacity: 0,
                                            rotate: darkMode ? 90 : -90,
                                            scale: 0.5
                                        }}
                                        transition={{
                                            duration: 0.28,
                                            ease: 'easeInOut'
                                        }}
                                        className="absolute inset-0 flex items-center justify-center"
                                    >
                                        {darkMode ? (
                                            <Sun size={18} />
                                        ) : (
                                            <Moon size={18} />
                                        )}
                                    </motion.span>
                                </AnimatePresence>
                            </span>
                        </IconButton>

                        {/* PROFILE */}
                        <div className="relative">
                            <motion.button
                                type="button"
                                onClick={() =>
                                    setOpenMenu(openMenu === 'profile' ? null : 'profile')
                                }
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.97 }}
                                transition={{ duration: 0.2 }}
                                className="flex items-center gap-2 rounded-full p-1 transition-colors hover:bg-variant"
                            >
                                <span className="avatar">{user.initials}</span>

                                <span className="hidden text-left lg:block">
                                    <span className="block text-xs font-semibold text-ink dark:text-night-ink">
                                        {user.name}
                                    </span>
                                    <span className="block text-[11px] text-muted dark:text-night-muted">
                                        {user.role}
                                    </span>
                                </span>

                                <motion.span
                                    animate={{
                                        rotate: openMenu === 'profile' ? 180 : 0
                                    }}
                                    transition={{ duration: 0.25 }}
                                    className="hidden text-muted lg:block"
                                >
                                    <ChevronDown size={15} />
                                </motion.span>
                            </motion.button>

                            {/* ANIMATED PROFILE DROPDOWN */}
                            <AnimatePresence>
                                {openMenu === 'profile' && (
                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            y: 10,
                                            scale: 0.96
                                        }}
                                        animate={{
                                            opacity: 1,
                                            y: 0,
                                            scale: 1
                                        }}
                                        exit={{
                                            opacity: 0,
                                            y: 8,
                                            scale: 0.96
                                        }}
                                        transition={{
                                            duration: 0.2,
                                            ease: 'easeOut'
                                        }}
                                        className="dropdown absolute right-0 top-full z-50 mt-3 w-56 origin-top-right shadow-xl"
                                    >
                                        <div className="border-b border-line px-3 py-3 dark:border-night-line">
                                            <p className="text-sm font-semibold text-ink dark:text-night-ink">
                                                {user.name}
                                            </p>
                                            <p className="text-xs text-muted dark:text-night-muted">
                                                {user.email}
                                            </p>
                                        </div>

                                        <div className="p-1.5">
                                            <motion.button
                                                type="button"
                                                whileHover={{ x: 3 }}
                                                className="dropdown-item w-full"
                                            >
                                                <LayoutGrid size={16} />
                                                Executive Overview
                                            </motion.button>

                                            <motion.button
                                                type="button"
                                                whileHover={{ x: 3 }}
                                                className="dropdown-item w-full"
                                            >
                                                <Settings size={16} />
                                                Account Settings
                                            </motion.button>

                                            <motion.button
                                                type="button"
                                                whileHover={{ x: 3 }}
                                                className="dropdown-item w-full text-red-600"
                                            >
                                                Sign out
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* MOBILE MENU */}
                        <motion.div whileTap={{ scale: 0.9 }}>
                            <IconButton label="Open menu" className="md:hidden">
                                <Menu size={19} />
                            </IconButton>
                        </motion.div>

                    </div>
                </div>
            </motion.header>
        </MotionConfig>

    );
}

export default HeaderDshbrd