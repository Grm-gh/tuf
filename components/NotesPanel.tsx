"use client";

import { format, startOfDay } from "date-fns";
import { useLocalStorage } from "@/hooks/useLocalStorage";

type NotesPanelProps = {
  monthAnchor: Date;
  rangeStart: Date | null;
  rangeEnd: Date | null;
};

function monthStorageKey(d: Date) {
  return `calendar_month_${format(d, "yyyy-MM")}`;
}

function selectionStorageKey(
  start: Date | null,
  end: Date | null,
): string | null {
  if (!start) return null;
  const a = format(startOfDay(start), "yyyy-MM-dd");
  if (!end) return `calendar_day_${a}`;
  const b = format(startOfDay(end), "yyyy-MM-dd");
  return `calendar_range_${a}_${b}`;
}

export default function NotesPanel({
  monthAnchor,
  rangeStart,
  rangeEnd,
}: NotesPanelProps) {
  const monthKey = monthStorageKey(monthAnchor);
  const selKey = selectionStorageKey(rangeStart, rangeEnd);

  const [monthlyNotes, setMonthlyNotes] = useLocalStorage(monthKey, "");
  const [selectionNotes, setSelectionNotes] = useLocalStorage(selKey, "");

  return (
    <div className="flex h-full min-h-[min(40vh,220px)] flex-col sm:min-h-[200px] md:min-h-[240px] lg:min-h-[260px]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.32em] text-slate-500 dark:text-cyan-200/70">
            Notes Studio
          </p>
          <h2 className="mt-2 text-base font-semibold tracking-tight text-slate-900 dark:text-white md:text-lg">
            Monthly Notes
          </h2>
        </div>
        <div className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-xs font-medium text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          {format(monthAnchor, "MMMM")}
        </div>
      </div>

      <div className="flex-1 rounded-[2rem] border border-slate-200/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(241,245,255,0.92))] p-4 shadow-[0_18px_50px_rgba(148,163,184,0.18)] ring-1 ring-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.94),rgba(30,41,59,0.72))] dark:ring-white/10">
        <div className="mb-3 flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_0_8px_rgba(56,189,248,0.12)]" />
          <p className="text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400">
            Freeform planning
          </p>
        </div>
        <textarea
          value={monthlyNotes}
          onChange={(e) => setMonthlyNotes(e.target.value)}
          placeholder="Write your monthly notes here..."
          className="h-full w-full resize-none rounded-[1.6rem] border border-slate-200/80 bg-white/92 px-4 py-4 text-sm leading-6 text-slate-800 shadow-inner shadow-slate-200/50 outline-none placeholder:text-slate-400 transition-all duration-200 focus:border-sky-300 focus:bg-white focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:shadow-none dark:placeholder:text-slate-500 md:text-sm"
          spellCheck
        />
      </div>

      {selKey ? (
        <div className="mt-4 rounded-[1.75rem] border border-slate-200/70 bg-white/75 p-3 shadow-sm ring-1 ring-white/40 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:ring-white/10">
          <details className="group">
            <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold text-sky-700 transition-colors duration-200 hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200">
              <span className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                Notes for{" "}
                {rangeEnd
                  ? `${format(rangeStart!, "MMM d")} - ${format(rangeEnd, "MMM d")}`
                  : format(rangeStart!, "MMM d, yyyy")}
              </span>
              <svg
                className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </summary>
            <div className="mt-3">
              <textarea
                value={selectionNotes}
                onChange={(e) => setSelectionNotes(e.target.value)}
                placeholder="Add notes for this date range..."
                className="w-full resize-none rounded-[1.4rem] border border-slate-200/80 bg-white/90 px-4 py-3 text-sm text-slate-800 shadow-inner shadow-slate-200/40 outline-none placeholder:text-slate-400 transition-all duration-200 focus:border-sky-300 focus:bg-white focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:shadow-none dark:placeholder:text-slate-500"
                rows={3}
              />
            </div>
          </details>
        </div>
      ) : null}
    </div>
  );
}
