import { v4 as uuid } from "uuid";
import type { Goal, GoalHorizon, ID } from "../../../lib/types";
import { load, save } from "../../../lib/storage";
import { isISOInRange } from "../../../lib/date";

const KEY = "pp:goals";

function all(): Goal[] {
  return load<Goal[]>(KEY, []);
}

function persist(list: Goal[]) {
  save(KEY, list);
}

export function listGoals(): Goal[] {
  return all().sort((a, b) => a.targetDate.localeCompare(b.targetDate));
}

export function listGoalsByHorizon(h: GoalHorizon): Goal[] {
  return listGoals().filter((g) => g.horizon === h);
}

export function createGoal(input: {
  title: string;
  description?: string;
  horizon: GoalHorizon;
  targetDate: string; // ISO
  parts?: Partial<Goal>;
}): Goal {
  const now = new Date().toISOString();
  const base = {
    id: uuid(),
    title: input.title.trim(),
    description: input.description?.trim() || "",
    createdAt: now,
    updatedAt: now,
    targetDate: input.targetDate,
    completed: false,
  } as const;

  let goal: Goal;
  const d = new Date(input.targetDate);
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  if (input.horizon === "year") {
    goal = { ...base, horizon: "year", year };
  } else if (input.horizon === "month") {
    goal = { ...base, horizon: "month", year, month };
  } else {
    goal = { ...base, horizon: "day", year, month, day };
  }

  const list = all();
  list.push(goal);
  persist(list);
  return goal;
}

export function updateGoal(id: ID, patch: Partial<Omit<Goal, "id" | "createdAt">>): Goal | undefined {
  const list = all();
  const idx = list.findIndex((g) => g.id === id);
  if (idx === -1) return undefined;
  const updated: Goal = { ...list[idx], ...patch, updatedAt: new Date().toISOString() } as Goal;
  list[idx] = updated;
  persist(list);
  return updated;
}

export function deleteGoal(id: ID): boolean {
  const list = all();
  const next = list.filter((g) => g.id !== id);
  if (next.length === list.length) return false;
  persist(next);
  return true;
}

export function goalsInRange(start: Date, end: Date): Goal[] {
  return listGoals().filter((g) => isISOInRange(g.targetDate, start, end));
}
