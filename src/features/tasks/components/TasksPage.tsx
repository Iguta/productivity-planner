import { useMemo, useState } from 'react'
import TaskForm from './TaskForm'
import TaskList from './TaskList'
import { createTask, deleteTask, listTasks, prioritizeTasks, searchTasks, toggleTaskCompletion, updateTask } from '../services/taskService'
import type { Task } from '../../../lib/types'

export default function TasksPage() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'priority' | 'dueDate'>('priority')
  const [editing, setEditing] = useState<Task | null>(null)
  const [tick, setTick] = useState(0)

  const tasks = useMemo(() => {
    const res = query ? searchTasks(query) : listTasks()
    return sort === 'priority' ? prioritizeTasks('priority') : res.sort((a,b) => a.dueDate.localeCompare(b.dueDate))
  }, [query, sort, tick])

  function refresh() { setTick(t => t + 1) }

  function handleCreate(data: Parameters<typeof createTask>[0]) {
    createTask(data); refresh(); setEditing(null)
  }
  function handleUpdate(data: Parameters<typeof createTask>[0]) {
    if (!editing) return
    updateTask(editing.id, data); refresh(); setEditing(null)
  }

  return (
    <section className="stack">
      <div className="row wrap">
        <input aria-label="Search tasks" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tasks..." />
        <select aria-label="Sort by" value={sort} onChange={e => setSort(e.target.value as any)}>
          <option value="priority">Sort: Priority</option>
          <option value="dueDate">Sort: Due date</option>
        </select>
      </div>

      <h2>{editing ? 'Edit task' : 'Add task'}</h2>
      <TaskForm initial={editing ?? undefined} onSubmit={editing ? handleUpdate : handleCreate} onCancel={() => setEditing(null)} />

      <h2>Tasks</h2>
      <TaskList
        tasks={tasks}
        onToggleComplete={(id) => { toggleTaskCompletion(id); refresh() }}
        onEdit={(t) => setEditing(t)}
        onDelete={(id) => { deleteTask(id); refresh() }}
      />
    </section>
  )
}
