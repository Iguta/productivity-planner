import { useMemo, useState } from 'react'
import type { Goal, GoalHorizon } from '../../../lib/types'
import { createGoal, deleteGoal, listGoals, listGoalsByHorizon, updateGoal } from '../services/goalService'

export default function GoalsPage() {
  const [horizon, setHorizon] = useState<GoalHorizon>('day')
  const [targetDate, setTargetDate] = useState<string>(new Date().toISOString().slice(0,10))
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [filter, setFilter] = useState<GoalHorizon | 'all'>('all')
  const [tick, setTick] = useState(0)

  const goals = useMemo(() => {
    if (filter === 'all') return listGoals()
    return listGoalsByHorizon(filter)
  }, [filter, tick])

  function refresh() { setTick(t => t + 1) }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    createGoal({ title, description, horizon, targetDate });
    setTitle(''); setDescription(''); refresh()
  }

  function toggleComplete(g: Goal) {
    updateGoal(g.id, { completed: !g.completed }); refresh()
  }

  return (
    <section className="stack">
      <h2>Add goal</h2>
      <form className="card form" onSubmit={submit}>
        <div className="grid">
          <label>
            <span>Horizon</span>
            <select value={horizon} onChange={e => setHorizon(e.target.value as GoalHorizon)}>
              <option value="day">Daily</option>
              <option value="month">Monthly</option>
              <option value="year">Yearly</option>
            </select>
          </label>
          <label>
            <span>Target date</span>
            <input type="date" value={targetDate} onChange={e => setTargetDate(e.target.value)} />
          </label>
        </div>
        <label>
          <span>Title</span>
          <input required value={title} onChange={e => setTitle(e.target.value)} />
        </label>
        <label>
          <span>Description</span>
          <textarea value={description} onChange={e => setDescription(e.target.value)} />
        </label>
        <div className="row"><button className="primary">Add</button></div>
      </form>

      <div className="row wrap">
        <h2 className="grow">Goals</h2>
        <select aria-label="Filter" value={filter} onChange={e => setFilter(e.target.value as any)}>
          <option value="all">All</option>
          <option value="day">Daily</option>
          <option value="month">Monthly</option>
          <option value="year">Yearly</option>
        </select>
      </div>
      <ul className="list">
        {goals.map(g => (
          <li key={g.id} className={`item ${g.completed ? 'done' : ''}`}>
            <div className="itemMain">
              <label className="checkbox">
                <input type="checkbox" checked={g.completed} onChange={() => toggleComplete(g)} aria-label={`Toggle complete ${g.title}`} />
              </label>
              <div className="meta">
                <div className="title">{g.title} <span className="chip">{g.horizon}</span></div>
                {g.description && <div className="desc">{g.description}</div>}
                <div className="chips">
                  <span className="chip">Target: {g.targetDate}</span>
                </div>
              </div>
            </div>
            <div className="actions">
              <button className="danger" onClick={() => { deleteGoal(g.id); refresh() }}>Delete</button>
            </div>
          </li>
        ))}
        {goals.length === 0 && <li className="muted">No goals yet.</li>}
      </ul>
    </section>
  )
}
