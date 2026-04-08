"use client";

import { useEffect } from "react";
import { format } from "date-fns";
import clsx from "clsx";
import type { RangeRole } from "@/types/calendar";

function isWeekend(d: Date) {
  const day = d.getDay();
  return day === 0 || day === 6;
}

type DayCellProps = {
  date: Date;
  onClick: (date: Date) => void;
  role: RangeRole;
  isCurrentMonth: boolean;
  isToday: boolean;
  isEditing: boolean;
  notes: string;
  onNotesChange: (notes: string) => void;
  hasNotes: boolean;
  onNotesClick: () => void;
  onHover: (date: Date | null) => void;
  isHovered: boolean;
  onSave: () => void;
  onDelete: () => void;
  onCancel: () => void;
};

export default function DayCell({
  date,
  onClick,
  role,
  isCurrentMonth,
  isToday,
  isEditing,
  notes,
  onNotesChange,
  hasNotes,
  onNotesClick,
  onHover,
  isHovered,
  onSave,
  onDelete,
  onCancel,
}: DayCellProps) {
  const weekend = isWeekend(date);

  useEffect(() => {
    if (!isEditing) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onNotesClick();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isEditing, onNotesClick]);

  return (
    <div
      className="relative flex min-h-[44px] min-w-0 items-center justify-center md:min-h-0"
      onMouseEnter={() => onHover(date)}
      onMouseLeave={() => onHover(null)}
    >
      {role === "start" && (
        <div className="pointer-events-none absolute inset-y-1 right-0 z-0 w-5 rounded-r-full bg-sky-100/90 dark:bg-sky-500/20" />
      )}
      {role === "end" && (
        <div className="pointer-events-none absolute inset-y-1 left-0 z-0 w-5 rounded-l-full bg-sky-100/90 dark:bg-sky-500/20" />
      )}
      <button
        type="button"
        onClick={() => onClick(date)}
        className={clsx(
          "relative z-10 flex h-11 w-11 min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-2xl text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 md:h-11 md:w-11 md:min-h-0 md:min-w-0 md:rounded-[1.1rem]",
          !isCurrentMonth && "font-normal text-slate-300 dark:text-slate-600",
          isCurrentMonth &&
            role === "none" &&
            (weekend
              ? "text-sky-700 hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-sky-400/10"
              : "text-slate-700 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"),
          isCurrentMonth &&
            role === "none" &&
            isToday &&
            "bg-[linear-gradient(135deg,rgba(240,249,255,1),rgba(224,242,254,1))] text-slate-900 ring-1 ring-sky-300/60 shadow-md shadow-sky-200/60 dark:bg-[linear-gradient(135deg,rgba(14,116,144,0.35),rgba(14,165,233,0.28))] dark:text-white dark:ring-sky-400/30 dark:shadow-none",
          role === "pending" &&
            "rounded-full border-2 border-dashed border-sky-400 bg-sky-50/80 text-sky-600 shadow-sm dark:bg-sky-500/10 dark:text-sky-300",
          role === "single" &&
            "rounded-full bg-[linear-gradient(135deg,#0f172a,#0369a1)] text-white shadow-lg shadow-sky-300/40 ring-2 ring-sky-300/60 dark:shadow-sky-900/40 dark:ring-sky-400/30",
          role === "start" &&
            "rounded-full bg-[linear-gradient(135deg,#082f49,#0ea5e9)] text-white shadow-lg shadow-sky-300/40 ring-2 ring-sky-300/60 dark:shadow-sky-900/40 dark:ring-sky-400/30",
          role === "middle" &&
            "h-10 w-full max-w-[2.9rem] rounded-none bg-sky-100/90 text-slate-950 shadow-sm dark:bg-sky-500/15 dark:text-sky-50 md:h-9 md:max-w-none",
          role === "end" &&
            "rounded-full bg-[linear-gradient(135deg,#38bdf8,#2563eb)] text-white shadow-lg shadow-sky-300/40 ring-2 ring-sky-200/70 dark:shadow-sky-900/40 dark:ring-sky-400/30",
        )}
      >
        <span className="leading-none">{format(date, "d")}</span>
        {isCurrentMonth && role === "none" && isToday && (
          <span className="absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-sky-500" />
        )}

        {hasNotes && (
          <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_0_4px_rgba(251,191,36,0.18)] dark:bg-amber-300" />
        )}
      </button>

      {isHovered && hasNotes && !isEditing && (
        <div className="absolute left-1/2 top-full z-50 mt-3 w-52 -translate-x-1/2 transform rounded-[1.2rem] bg-slate-950/95 px-3 py-3 text-xs text-white shadow-2xl ring-1 ring-white/10 backdrop-blur-xl">
          <div className="mb-1 font-medium text-sky-300">
            {format(date, "MMM d, yyyy")}
          </div>
          <div className="max-h-32 overflow-y-auto whitespace-pre-wrap text-slate-200">
            {notes.length > 150 ? `${notes.substring(0, 150)}...` : notes}
          </div>
          <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-950" />
        </div>
      )}

      {isEditing && (
        <div className="absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2 transform rounded-[1.6rem] border border-slate-200/80 bg-white/95 p-3 shadow-2xl ring-1 ring-white/60 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/95 dark:ring-white/10">
          <div className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            Notes for {format(date, "MMM d, yyyy")}
          </div>
          <textarea
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Add notes for this date..."
            className="w-full resize-none rounded-[1.2rem] border border-slate-200 bg-slate-50/90 px-3 py-2 text-sm text-slate-900 shadow-inner shadow-slate-200/40 outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:shadow-none dark:placeholder:text-slate-500"
            rows={3}
            autoFocus
          />
          <div className="mt-3 flex items-center justify-between">
            {notes.trim() && (
              <button
                onClick={() => {
                  if (window.confirm("Are you sure you want to delete these notes?")) {
                    onDelete();
                  }
                }}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-red-600 transition-colors duration-200 hover:bg-red-50 hover:text-red-700 dark:text-red-300 dark:hover:bg-red-500/10"
              >
                Delete
              </button>
            )}
            <div className="flex gap-2">
              <button
                onClick={onCancel}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors duration-200 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={onSave}
                className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-slate-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
              >
                Save
              </button>
            </div>
          </div>
          <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-slate-200/80 bg-white dark:border-white/10 dark:bg-slate-950" />
        </div>
      )}
    </div>
  );
}
