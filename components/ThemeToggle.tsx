'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05, y: -1 }}
      whileTap={{ scale: 0.95 }}
      className="group relative inline-flex h-12 min-w-[92px] items-center rounded-full border border-slate-300/80 bg-white/90 px-1 shadow-sm shadow-slate-200/80 transition-all duration-200 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:bg-white/10"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ x: isDark ? 0 : 40 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="absolute left-1 flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0f172a,#334155)] text-white shadow-lg shadow-slate-300/30 dark:bg-[linear-gradient(135deg,#e2e8f0,#ffffff)] dark:text-slate-900 dark:shadow-black/20"
      >
        {isDark ? (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
          </svg>
        )}
      </motion.div>
      <span className="ml-12 text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-300">
        {isDark ? 'Night' : 'Day'}
      </span>
    </motion.button>
  );
}
