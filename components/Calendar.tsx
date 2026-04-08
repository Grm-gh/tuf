"use client";

import { useState } from "react";
import { format } from "date-fns";
import HeroImage from "./HeroImage";
import CalendarGrid from "./CalendarGrid";
import CalendarHeader from "./CalendarHeader";
import NotesPanel from "./NotesPanel";
import SpiralBinding from "./SpiralBinding";
import { generateCalendarDays } from "@/utils/calendar";
import { useDateRange } from "@/hooks/useDateRange";
import { useDateNotes } from "@/hooks/useDateNotes";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDayDate, setSelectedDayDate] = useState<Date | null>(null);

  const days = generateCalendarDays(currentDate);

  const { start, end, handleDateClick, getRangeRole } = useDateRange();
  const {
    editingDate,
    hoveredDate,
    setHoveredDate,
    tempNotes,
    setTempNotes,
    getDateNotes,
    hasNotes,
    handleDateClick: handleDateNotesClick,
    saveNotes,
    deleteNotes,
  } = useDateNotes();

  const selectedDayNotes = selectedDayDate ? getDateNotes(selectedDayDate) : "";

  return (
    <section className="mx-auto w-full max-w-[min(100%,1440px)] overflow-hidden rounded-[2.5rem] border border-white/50 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(240,245,255,0.84))] p-3 shadow-[0_28px_90px_rgba(30,41,59,0.16)] ring-1 ring-slate-200/60 backdrop-blur-2xl dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(7,14,26,0.94),rgba(12,22,38,0.92))] dark:ring-white/10 sm:p-4 md:p-5">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-slate-950/65">
        <SpiralBinding />

        <div className="border-b border-slate-200/70 bg-white/55 px-5 py-4 dark:border-white/10 dark:bg-white/[0.03] sm:px-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.38em] text-slate-500 dark:text-slate-400">
                Studio Calendar
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-3xl">
                A more beautiful way to map the month
              </h1>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
              Browse dates, sketch monthly plans, and keep quick notes in a calendar that feels calm instead of clinical.
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 md:p-6 lg:p-7">
          <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-950/95 shadow-[0_20px_60px_rgba(15,23,42,0.18)] dark:border-white/10 dark:shadow-[0_28px_60px_rgba(2,6,23,0.4)]">
              <HeroImage currentDate={currentDate} />
            </div>

            <div className="flex flex-col gap-6">
              <NotesPanel
                monthAnchor={currentDate}
                rangeStart={start}
                rangeEnd={end}
              />

              <div className="hidden rounded-[2rem] border border-slate-200/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(239,244,255,0.88))] p-6 text-slate-900 shadow-[0_22px_60px_rgba(148,163,184,0.2)] ring-1 ring-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.94),rgba(15,23,42,0.78))] dark:text-slate-100 dark:ring-white/10 lg:flex lg:flex-col">
                <p className="text-xs uppercase tracking-[0.32em] text-slate-500 dark:text-cyan-200/75">
                  Selected Day
                </p>
                {selectedDayDate ? (
                  <>
                    <h2 className="mt-4 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                      {format(selectedDayDate, "EEEE, MMM d")}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {format(selectedDayDate, "yyyy")}
                    </p>
                    <div className="mt-4 flex-1 overflow-y-auto rounded-[1.5rem] border border-slate-200/80 bg-white/90 p-4 text-sm text-slate-800 shadow-inner shadow-slate-200/40 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:shadow-none">
                      {selectedDayNotes ? (
                        <p className="whitespace-pre-wrap break-words">
                          {selectedDayNotes}
                        </p>
                      ) : (
                        <p className="italic text-slate-400 dark:text-slate-500">
                          No notes for this day yet.
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="mt-4 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                      Select a Day
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      Choose any date below to preview its notes here and open the quick-edit panel directly from the grid.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-[2rem] border border-slate-200/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(245,247,255,0.96))] p-5 shadow-[0_22px_60px_rgba(148,163,184,0.18)] ring-1 ring-white/70 dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(248,250,252,0.08),rgba(15,23,42,0.12))] dark:ring-white/10 sm:p-6">
            <CalendarHeader
              currentDate={currentDate}
              setCurrentDate={setCurrentDate}
            />

            <CalendarGrid
              days={days}
              currentMonth={currentDate}
              handleDateClick={(date) => {
                handleDateClick(date);
                setSelectedDayDate(date);
              }}
              getRangeRole={getRangeRole}
              editingDate={editingDate}
              hoveredDate={hoveredDate}
              setHoveredDate={setHoveredDate}
              tempNotes={tempNotes}
              setTempNotes={setTempNotes}
              getDateNotes={getDateNotes}
              hasNotes={hasNotes}
              handleDateNotesClick={handleDateNotesClick}
              saveNotes={saveNotes}
              deleteNotes={deleteNotes}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
