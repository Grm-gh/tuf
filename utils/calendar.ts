import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
} from "date-fns";

export function generateCalendarDays(currentDate: Date) {
  const startMonth = startOfMonth(currentDate);
  const endMonth = endOfMonth(currentDate);

  const startDate = startOfWeek(startMonth, {
    weekStartsOn: 1,
  });

  const endDate = endOfWeek(endMonth, {
    weekStartsOn: 1,
  });

  return eachDayOfInterval({
    start: startDate,
    end: endDate,
  });
}