export type ID = string;

export type Priority = 1 | 2 | 3 | 4 | 5; // 5 highest

export interface Task {
  id: ID;
  title: string;
  description?: string;
  dueDate: string; // ISO date string
  priority: Priority;
  completed: boolean;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

export type GoalHorizon = "year" | "month" | "day";

export interface GoalBase {
  id: ID;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  targetDate: string; // ISO date within the horizon
  completed: boolean;
}

export interface YearlyGoal extends GoalBase {
  horizon: "year";
  year: number; // e.g., 2026
}

export interface MonthlyGoal extends GoalBase {
  horizon: "month";
  year: number;
  month: number; // 1-12
}

export interface DailyGoal extends GoalBase {
  horizon: "day";
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

export type Goal = YearlyGoal | MonthlyGoal | DailyGoal;

export interface ProgressSummary {
  period: "week" | "month" | "year";
  rangeStart: string; // ISO
  rangeEnd: string; // ISO
  tasks: { total: number; completed: number; percent: number };
  goals: { total: number; completed: number; percent: number };
  recommendation?: string;
}
