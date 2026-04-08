import { isSameDay } from "date-fns";

const FIXED_US: { m: number; d: number; label: string }[] = [
  { m: 0, d: 1, label: "New Year's Day" },
  { m: 6, d: 4, label: "Independence Day" },
  { m: 10, d: 11, label: "Veterans Day" },
  { m: 11, d: 25, label: "Christmas" },
];

/** Observed floating holidays — extend per year as needed */
const FLOATING: Record<number, { m: number; d: number; label: string }[]> = {
  2026: [
    { m: 0, d: 19, label: "MLK Day" },
    { m: 1, d: 16, label: "Presidents' Day" },
    { m: 4, d: 25, label: "Memorial Day" },
    { m: 8, d: 7, label: "Labor Day" },
    { m: 10, d: 26, label: "Thanksgiving" },
  ],
  2027: [
    { m: 0, d: 18, label: "MLK Day" },
    { m: 1, d: 15, label: "Presidents' Day" },
    { m: 4, d: 31, label: "Memorial Day" },
    { m: 8, d: 6, label: "Labor Day" },
    { m: 10, d: 25, label: "Thanksgiving" },
  ],
};

export function getHolidayLabel(date: Date): string | null {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  for (const h of FIXED_US) {
    if (h.m === m && h.d === d) return h.label;
  }
  const float = FLOATING[y];
  if (!float) return null;
  for (const h of float) {
    const hd = new Date(y, h.m, h.d);
    if (isSameDay(date, hd)) return h.label;
  }
  return null;
}
