import { useState } from "react";
import {
  isAfter,
  isBefore,
  isEqual,
  isSameDay,
  startOfDay,
} from "date-fns";
import type { RangeRole } from "@/types/calendar";

export function getRangeRole(
  date: Date,
  start: Date | null,
  end: Date | null,
): RangeRole {
  const d = startOfDay(date);
  if (!start) return "none";
  const s = startOfDay(start);
  if (!end) {
    return isSameDay(d, s) ? "pending" : "none";
  }
  const e = startOfDay(end);
  if (isSameDay(s, e)) {
    return isSameDay(d, s) ? "single" : "none";
  }
  if (isSameDay(d, s)) return "start";
  if (isSameDay(d, e)) return "end";
  if (isAfter(d, s) && isBefore(d, e)) return "middle";
  return "none";
}

export function useDateRange() {
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);

  const handleDateClick = (date: Date) => {
    const day = startOfDay(date);
    if (!start || (start && end)) {
      setStart(day);
      setEnd(null);
      return;
    }

    const s = startOfDay(start);
    if (isBefore(day, s)) {
      setStart(day);
      return;
    }

    setEnd(day);
  };

  const isInRange = (date: Date) => {
    if (!start || !end) return false;
    const d = startOfDay(date);
    const a = startOfDay(start);
    const b = startOfDay(end);
    return (
      (isAfter(d, a) || isEqual(d, a)) && (isBefore(d, b) || isEqual(d, b))
    );
  };

  return {
    start,
    end,
    handleDateClick,
    isInRange,
    getRangeRole: (date: Date) => getRangeRole(date, start, end),
  };
}
