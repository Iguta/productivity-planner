import { addDays, endOfMonth, endOfWeek, endOfYear, format, isAfter, isBefore, isSameDay, isWithinInterval, parseISO, startOfDay, startOfMonth, startOfWeek, startOfYear } from "date-fns";

export const fmt = (iso: string, f = "yyyy-MM-dd") => format(parseISO(iso), f);
export const todayISO = () => format(new Date(), "yyyy-MM-dd");
export const toISODate = (d: Date) => format(d, "yyyy-MM-dd");

export const weekRange = (d = new Date()) => ({
  start: startOfWeek(d, { weekStartsOn: 1 }),
  end: endOfWeek(d, { weekStartsOn: 1 }),
});

export const monthRange = (d = new Date()) => ({ start: startOfMonth(d), end: endOfMonth(d) });
export const yearRange = (d = new Date()) => ({ start: startOfYear(d), end: endOfYear(d) });

export function daysInRange(start: Date, end: Date): Date[] {
  const out: Date[] = [];
  let cur = startOfDay(start);
  const last = startOfDay(end);
  while (!isAfter(cur, last)) {
    out.push(cur);
    cur = addDays(cur, 1);
  }
  return out;
}

export function isISOInRange(iso: string, start: Date, end: Date): boolean {
  const d = parseISO(iso);
  return isWithinInterval(d, { start, end });
}

export { parseISO, isSameDay, isBefore, isAfter };
