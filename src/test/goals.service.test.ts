import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createGoal, listGoalsByHorizon, updateGoal } from '../features/goals/services/goalService'

describe('goalService', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => localStorage.clear())

  it('creates goals by horizon and lists', () => {
    createGoal({ title: 'Year', horizon: 'year', targetDate: '2026-01-01' })
    createGoal({ title: 'Month', horizon: 'month', targetDate: '2026-02-01' })
    const d = createGoal({ title: 'Day', horizon: 'day', targetDate: '2026-02-02' })

    expect(listGoalsByHorizon('year').length).toBe(1)
    expect(listGoalsByHorizon('month').length).toBe(1)
    expect(listGoalsByHorizon('day').length).toBe(1)

    const toggled = updateGoal(d.id, { completed: true })!
    expect(toggled.completed).toBe(true)
  })
})
