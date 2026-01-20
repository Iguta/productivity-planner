import type { ProgressSummary } from "../../../lib/types";
import { tasksInRange } from "../../tasks/services/taskService";
import { goalsInRange } from "../../goals/services/goalService";
import { weekRange, monthRange, yearRange, toISODate, daysInRange } from "../../../lib/date";

export function progress(period: "week" | "month" | "year", now = new Date()): ProgressSummary {
  const { start, end } = period === "week" ? weekRange(now) : period === "month" ? monthRange(now) : yearRange(now);

  const tasks = tasksInRange(start, end);
  const goals = goalsInRange(start, end);
  const tasksCompleted = tasks.filter((t) => t.completed).length;
  const goalsCompleted = goals.filter((g) => g.completed).length;

  const tPercent = tasks.length ? Math.round((tasksCompleted / tasks.length) * 100) : 100;
  const gPercent = goals.length ? Math.round((goalsCompleted / goals.length) * 100) : 100;

  const rec = recommendation(period, now, tPercent, gPercent, toISODate(start), toISODate(end));

  return {
    period,
    rangeStart: toISODate(start),
    rangeEnd: toISODate(end),
    tasks: { total: tasks.length, completed: tasksCompleted, percent: tPercent },
    goals: { total: goals.length, completed: goalsCompleted, percent: gPercent },
    recommendation: rec,
  };
}

export function recommendation(
  _period: "week" | "month" | "year",
  now: Date,
  tasksPercent: number,
  goalsPercent: number,
  rangeStartISO: string,
  rangeEndISO: string,
): string | undefined {
  const days = daysInRange(new Date(rangeStartISO), new Date(rangeEndISO));
  const todayIdx = days.findIndex((d) => toISODate(d) === toISODate(now));
  const elapsed = Math.max(1, todayIdx + 1);
  const expected = Math.round((elapsed / days.length) * 100);
  const avg = Math.round((tasksPercent + goalsPercent) / 2);

  if (avg + 10 < expected) {
    return `You are behind the expected pace (${avg}% vs ${expected}%). Focus on 3 highest-priority items due before ${rangeEndISO}, schedule a daily 30–60 min block, and reduce scope of low-priority tasks.`;
  }
  if (avg < 50 && todayIdx > Math.floor(days.length / 2)) {
    return `Momentum needed: break goals into smaller steps and commit to a daily habit until ${rangeEndISO}. Consider deferring non-essential tasks.`;
  }
  return `You're on track. Keep prioritizing by impact and due date. Do a quick daily review to maintain momentum.`;
}
