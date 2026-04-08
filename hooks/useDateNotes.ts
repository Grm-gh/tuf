import { useState, useCallback } from "react";
import { format, startOfDay } from "date-fns";

function dateStorageKey(date: Date) {
  return `calendar_date_notes_${format(startOfDay(date), "yyyy-MM-dd")}`;
}

export function useDateNotes() {
  const [editingDate, setEditingDate] = useState<Date | null>(null);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [tempNotes, setTempNotes] = useState<string>("");

  const getDateNotes = useCallback((date: Date) => {
    if (typeof window === 'undefined') return "";
    const key = dateStorageKey(date);
    return localStorage.getItem(key) ?? "";
  }, []);

  const setDateNotes = useCallback((date: Date, notes: string) => {
    if (typeof window === 'undefined') return;
    const key = dateStorageKey(date);
    if (notes.trim()) {
      localStorage.setItem(key, notes);
    } else {
      localStorage.removeItem(key);
    }
  }, []);

  const hasNotes = useCallback((date: Date) => {
    if (typeof window === 'undefined') return false;
    const key = dateStorageKey(date);
    const notes = localStorage.getItem(key);
    return notes ? notes.trim().length > 0 : false;
  }, []);

  const startEditing = useCallback((date: Date) => {
    setEditingDate(date);
    setTempNotes(getDateNotes(date));
  }, [getDateNotes]);

  const stopEditing = useCallback(() => {
    setEditingDate(null);
    setTempNotes("");
  }, []);

  const saveNotes = useCallback((date: Date, notes: string) => {
    setDateNotes(date, notes);
    stopEditing();
  }, [setDateNotes, stopEditing]);

  const deleteNotes = useCallback((date: Date) => {
    setDateNotes(date, "");
    stopEditing();
  }, [setDateNotes, stopEditing]);

  const handleDateClick = useCallback((date: Date) => {
    // If already editing this date, stop editing
    if (editingDate && format(editingDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")) {
      stopEditing();
    } else {
      startEditing(date);
    }
  }, [editingDate, startEditing, stopEditing]);

  return {
    editingDate,
    hoveredDate,
    setHoveredDate,
    tempNotes,
    setTempNotes,
    getDateNotes,
    setDateNotes,
    hasNotes,
    handleDateClick,
    saveNotes,
    deleteNotes,
  };
}