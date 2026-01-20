import type { Task } from '../../../lib/types'

export interface TaskListProps {
  tasks: Task[]
  onToggleComplete: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

export default function TaskList({ tasks, onToggleComplete, onEdit, onDelete }: TaskListProps) {
  if (!tasks.length) {
    return <div className="muted">No tasks yet. Add your first task above.</div>
  }
  return (
    <ul className="list">
      {tasks.map(t => (
        <li key={t.id} className={`item ${t.completed ? 'done' : ''}`}>
          <div className="itemMain">
            <label className="checkbox">
              <input type="checkbox" checked={t.completed} onChange={() => onToggleComplete(t.id)} aria-label={`Toggle complete ${t.title}`} />
            </label>
            <div className="meta">
              <div className="title">{t.title}</div>
              {t.description && <div className="desc">{t.description}</div>}
              <div className="chips">
                <span className="chip">Due: {t.dueDate}</span>
                <span className="chip">Priority: {t.priority}</span>
              </div>
            </div>
          </div>
          <div className="actions">
            <button onClick={() => onEdit(t)}>Edit</button>
            <button className="danger" onClick={() => onDelete(t.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  )
}
