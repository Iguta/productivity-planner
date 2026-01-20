import { useMemo, useState } from 'react'
import { daysInRange, monthRange, toISODate, isSameDay, parseISO } from '../../../lib/date'
import { listTasks } from '../services/taskService'

export default function CalendarPage() {
  const [cursor, setCursor] = useState(new Date())
  const { start, end } = useMemo(() => monthRange(cursor), [cursor])
  const days = useMemo(() => daysInRange(start, end), [start, end])
  const tasks = useMemo(() => listTasks(), [])
  const [selected, setSelected] = useState<Date | null>(null)

  const tasksByDay = useMemo(() => {
    const map = new Map<string, number>()
    for (const d of days) map.set(toISODate(d), 0)
    for (const t of tasks) {
      const key = t.dueDate
      if (map.has(key)) map.set(key, (map.get(key) || 0) + 1)
    }
    return map
  }, [days, tasks])

  const selectedTasks = useMemo(() => {
    if (!selected) return []
    return tasks.filter(t => isSameDay(parseISO(t.dueDate), selected))
  }, [tasks, selected])

  function prevMonth() {
    const d = new Date(cursor); d.setMonth(d.getMonth() - 1); setCursor(d)
  }
  function nextMonth() {
    const d = new Date(cursor); d.setMonth(d.getMonth() + 1); setCursor(d)
  }

  return (
    <section className="stack">
      <div className="row space">
        <button onClick={prevMonth}>Prev</button>
        <h2>{cursor.toLocaleString(undefined, { month: 'long', year: 'numeric' })}</h2>
        <button onClick={nextMonth}>Next</button>
      </div>
      <div className="calendar">
        {days.map(d => {
          const key = toISODate(d)
          const count = tasksByDay.get(key) || 0
          const isSel = selected && isSameDay(d, selected)
          return (
            <button key={key} className={`cell ${isSel ? 'selected' : ''}`} onClick={() => setSelected(d)}>
              <div className="dateNum">{d.getDate()}</div>
              {count > 0 && <div className="badge">{count}</div>}
            </button>
          )
        })}
      </div>
      <div>
        <h3>{selected ? `Tasks on ${toISODate(selected)}` : 'Select a day'}</h3>
        <ul className="list compact">
          {selectedTasks.map(t => (
            <li key={t.id} className="item small">
              <div className="title">{t.title}</div>
              <div className="chips">
                <span className="chip">Priority: {t.priority}</span>
                <span className="chip">Done: {t.completed ? 'Yes' : 'No'}</span>
              </div>
            </li>
          ))}
          {selected && selectedTasks.length === 0 && <li className="muted">No tasks</li>}
        </ul>
      </div>
    </section>
  )
}
