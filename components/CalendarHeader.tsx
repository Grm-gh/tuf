"use client";

import { motion } from "framer-motion";
import { addMonths, format, subMonths } from "date-fns";
import ThemeToggle from "./ThemeToggle";

type CalendarHeaderProps = {
  currentDate: Date;
  setCurrentDate: (d: Date) => void;
};

export default function CalendarHeader({
  currentDate,
  setCurrentDate,
}: CalendarHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mb-5 rounded-[1.75rem] border border-slate-200/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(236,244,255,0.9))] px-4 py-4 text-slate-900 shadow-[0_18px_45px_rgba(148,163,184,0.16)] ring-1 ring-white/70 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(15,23,42,0.72),rgba(30,41,59,0.42))] dark:text-white dark:ring-white/10 sm:flex sm:items-center sm:justify-between sm:px-5 sm:py-5"
    >
      <div className="flex items-start gap-4">
        <div className="mt-1 hidden h-12 w-12 rounded-2xl bg-[linear-gradient(135deg,#0f172a,#334155)] p-[1px] shadow-lg shadow-slate-400/25 dark:block">
          <div className="flex h-full w-full items-center justify-center rounded-[calc(1rem-1px)] bg-slate-950 text-lg text-cyan-200">
            {format(currentDate, "d")}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-600 dark:text-slate-400">
            {format(currentDate, "EEEE, MMMM d")}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-3xl">
            {format(currentDate, "MMMM yyyy")}
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Tap a day to select it, or click the note dot to edit journal details.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 sm:mt-0 sm:justify-end">
        <motion.button
          type="button"
          onClick={() => setCurrentDate(new Date())}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="rounded-full border border-slate-300/80 bg-white/85 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-200/80 transition-all duration-200 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:shadow-none dark:hover:bg-white/10"
        >
          Today
        </motion.button>
        <motion.button
          type="button"
          onClick={() => setCurrentDate(subMonths(currentDate, 1))}
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="flex min-h-[50px] min-w-[50px] items-center justify-center rounded-2xl border border-slate-300/80 bg-white/85 text-2xl font-semibold text-slate-900 shadow-sm shadow-slate-200/80 transition-all duration-200 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:shadow-none dark:hover:bg-white/10 active:scale-95"
          aria-label="Previous month"
        >
          &#8249;
        </motion.button>
        <motion.button
          type="button"
          onClick={() => setCurrentDate(addMonths(currentDate, 1))}
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="flex min-h-[50px] min-w-[50px] items-center justify-center rounded-2xl border border-slate-300/80 bg-white/85 text-2xl font-semibold text-slate-900 shadow-sm shadow-slate-200/80 transition-all duration-200 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:shadow-none dark:hover:bg-white/10 active:scale-95"
          aria-label="Next month"
        >
          &#8250;
        </motion.button>
        <ThemeToggle />
      </div>
    </motion.div>
  );
}
