import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createTask, updateTask } from '../features/tasks/services/taskService'
import { createGoal, updateGoal } from '../features/goals/services/goalService'
import { progress, recommendation } from '../features/progress/services/progressService'

function iso(d: Date) { return d.toISOString().slice(0,10) }

describe('progressService', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => localStorage.clear())

  it('summarizes progress for week/month/year', () => {
    const now = new Date('2026-01-15T12:00:00Z')
    createTask({ title: 'T1', dueDate: iso(now), priority: 3 })
    const t2 = createTask({ title: 'T2', dueDate: iso(now), priority: 2 })
    updateTask(t2.id, { completed: true })

    const g1 = createGoal({ title: 'G1', horizon: 'month', targetDate: iso(now) })
    updateGoal(g1.id, { completed: true })

    const w = progress('week', now)
    const m = progress('month', now)
    const y = progress('year', now)

    expect(w.tasks.total).toBeGreaterThanOrEqual(2)
    expect(m.goals.completed).toBeGreaterThanOrEqual(1)
    expect(y.tasks.percent).toBeGreaterThanOrEqual(0)
  })

  it('gives a recommendation when behind', () => {
    const now = new Date('2026-01-28T12:00:00Z')
    const rec = recommendation('month', now, 10, 0, '2026-01-01', '2026-01-31')
    expect(rec).toMatch(/behind/)
  })
})
