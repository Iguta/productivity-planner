import { v4 as uuid } from "uuid";
import type { Task, Priority, ID } from "../../../lib/types";
import { load, save } from "../../../lib/storage";
import { isISOInRange } from "../../../lib/date";

const KEY = "pp:tasks";

function all(): Task[] {
  return load<Task[]>(KEY, []);
}

function persist(list: Task[]) {
  save(KEY, list);
}

export function listTasks(): Task[] {
  return all().sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
}

export function searchTasks(q: string): Task[] {
  const query = q.trim().toLowerCase();
  if (!query) return listTasks();
  return listTasks().filter(
    (t) => t.title.toLowerCase().includes(query) || (t.description ?? "").toLowerCase().includes(query)
  );
}

export function prioritizeTasks(by: "priority" | "dueDate" = "priority"): Task[] {
  const tasks = listTasks();
  if (by === "priority") {
    return tasks.sort((a, b) => b.priority - a.priority || a.dueDate.localeCompare(b.dueDate));
  }
  return tasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

export function createTask(input: {
  title: string;
  description?: string;
  dueDate: string;
  priority: Priority;
}): Task {
  const now = new Date().toISOString();
  const task: Task = {
    id: uuid(),
    title: input.title.trim(),
    description: input.description?.trim() || "",
    dueDate: input.dueDate,
    priority: input.priority,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
  const list = all();
  list.push(task);
  persist(list);
  return task;
}

export function updateTask(id: ID, patch: Partial<Omit<Task, "id" | "createdAt">>): Task | undefined {
  const list = all();
  const idx = list.findIndex((t) => t.id === id);
  if (idx === -1) return undefined;
  const updated: Task = { ...list[idx], ...patch, updatedAt: new Date().toISOString() };
  list[idx] = updated;
  persist(list);
  return updated;
}

export function deleteTask(id: ID): boolean {
  const list = all();
  const next = list.filter((t) => t.id !== id);
  if (next.length === list.length) return false;
  persist(next);
  return true;
}

export function toggleTaskCompletion(id: ID): Task | undefined {
  const list = all();
  const idx = list.findIndex((t) => t.id === id);
  if (idx === -1) return undefined;
  const updated = { ...list[idx], completed: !list[idx].completed, updatedAt: new Date().toISOString() };
  list[idx] = updated;
  persist(list);
  return updated;
}

export function tasksInRange(start: Date, end: Date): Task[] {
  return listTasks().filter((t) => isISOInRange(t.dueDate, start, end));
}
