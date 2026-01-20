import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createTask, deleteTask, listTasks, prioritizeTasks, searchTasks, updateTask, toggleTaskCompletion } from '../features/tasks/services/taskService'

describe('taskService', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => localStorage.clear())

  it('creates and lists tasks', () => {
    createTask({ title: 'A', dueDate: '2026-01-10', priority: 3 })
    createTask({ title: 'B', dueDate: '2026-01-09', priority: 5 })
    const list = listTasks()
    expect(list.length).toBe(2)
    expect(list[0].title).toBe('B') // due earlier
  })

  it('updates and toggles completion', () => {
    const t = createTask({ title: 'X', dueDate: '2026-01-10', priority: 2 })
    const updated = updateTask(t.id, { title: 'X2' })!
    expect(updated.title).toBe('X2')
    const toggled = toggleTaskCompletion(t.id)!
    expect(toggled.completed).toBe(true)
  })

  it('deletes tasks', () => {
    const t = createTask({ title: 'Del', dueDate: '2026-01-10', priority: 1 })
    expect(deleteTask(t.id)).toBe(true)
    expect(listTasks().length).toBe(0)
  })

  it('searches and prioritizes', () => {
    createTask({ title: 'Alpha', dueDate: '2026-01-10', priority: 1 })
    createTask({ title: 'Beta important', dueDate: '2026-01-12', priority: 5 })
    const results = searchTasks('important')
    expect(results.length).toBe(1)
    const ordered = prioritizeTasks('priority')
    expect(ordered[0].priority).toBe(5)
  })
})
