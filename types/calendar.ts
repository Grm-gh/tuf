export type DateRange = {
  start: Date | null;
  end: Date | null;
};

/** Visual role of a day relative to the selected range */
export type RangeRole =
  | "none"
  | "pending"
  | "single"
  | "start"
  | "middle"
  | "end";
