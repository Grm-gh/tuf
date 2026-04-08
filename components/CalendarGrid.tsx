"use client";

import { format, isSameMonth, isToday as isTodayFn } from "date-fns";
import DayCell from "./DayCell";
import type { RangeRole } from "@/types/calendar";

const WEEKDAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const;

type CalendarGridProps = {
  days: Date[];
  currentMonth: Date;
  handleDateClick: (date: Date) => void;
  getRangeRole: (date: Date) => RangeRole;
  editingDate: Date | null;
  hoveredDate: Date | null;
  setHoveredDate: (date: Date | null) => void;
  tempNotes: string;
  setTempNotes: (notes: string) => void;
  getDateNotes: (date: Date) => string;
  hasNotes: (date: Date) => boolean;
  handleDateNotesClick: (date: Date) => void;
  saveNotes: (date: Date, notes: string) => void;
  deleteNotes: (date: Date) => void;
};

export default function CalendarGrid({
  days,
  currentMonth,
  handleDateClick,
  getRangeRole,
  editingDate,
  hoveredDate,
  setHoveredDate,
  tempNotes,
  setTempNotes,
  getDateNotes,
  hasNotes,
  handleDateNotesClick,
  saveNotes,
  deleteNotes,
}: CalendarGridProps) {
  return (
    <div className="w-full min-w-0">
      <div className="rounded-[1.9rem] border border-slate-200/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(241,245,255,0.92))] p-4 shadow-[0_18px_45px_rgba(148,163,184,0.16)] ring-1 ring-white/70 dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.54),rgba(15,23,42,0.32))] dark:ring-white/10">
        <div className="mb-4 grid grid-cols-7 gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400 sm:text-sm">
          {WEEKDAYS.map((d, i) => (
            <div
              key={d}
              className={
                i >= 5
                  ? "text-center text-slate-700 dark:text-slate-300"
                  : "text-center text-slate-500 dark:text-slate-400"
              }
            >
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2.5">
          {days.map((date) => (
            <DayCell
              key={format(date, "yyyy-MM-dd")}
              date={date}
              onClick={handleDateClick}
              role={getRangeRole(date)}
              isCurrentMonth={isSameMonth(date, currentMonth)}
              isToday={isTodayFn(date)}
              isEditing={
                editingDate
                  ? format(editingDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
                  : false
              }
              notes={
                editingDate &&
                format(editingDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
                  ? tempNotes
                  : getDateNotes(date)
              }
              onNotesChange={setTempNotes}
              hasNotes={hasNotes(date)}
              onNotesClick={() => handleDateNotesClick(date)}
              onHover={setHoveredDate}
              isHovered={
                hoveredDate
                  ? format(hoveredDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
                  : false
              }
              onSave={() => saveNotes(date, tempNotes)}
              onDelete={() => deleteNotes(date)}
              onCancel={() => handleDateNotesClick(date)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
