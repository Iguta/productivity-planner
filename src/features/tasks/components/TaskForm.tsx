import { useState } from 'react'
import type { Priority, Task } from '../../../lib/types'

export interface TaskFormProps {
  initial?: Partial<Task>
  onSubmit: (data: { title: string; description?: string; dueDate: string; priority: Priority }) => void
  onCancel?: () => void
}

export default function TaskForm({ initial, onSubmit, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? new Date().toISOString().slice(0,10))
  const [priority, setPriority] = useState<Priority>((initial?.priority as Priority) ?? 3)

  return (
    <form className="card form" onSubmit={e => { e.preventDefault(); onSubmit({ title, description, dueDate, priority }) }}>
      <div className="grid">
        <label>
          <span>Title</span>
          <input required value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" />
        </label>
        <label>
          <span>Due date</span>
          <input type="date" required value={dueDate} onChange={e => setDueDate(e.target.value)} />
        </label>
      </div>
      <label>
        <span>Description</span>
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Optional description" />
      </label>
      <label>
        <span>Priority (1-5)</span>
        <input type="number" min={1} max={5} value={priority} onChange={e => setPriority(Number(e.target.value) as Priority)} />
      </label>
      <div className="row">
        <button type="submit" className="primary">Save</button>
        {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
