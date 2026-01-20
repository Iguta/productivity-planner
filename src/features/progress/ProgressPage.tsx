import { useMemo, useState } from 'react'
import { progress } from './services/progressService'

export default function ProgressPage() {
  const [now] = useState(new Date())

  const week = useMemo(() => progress('week', now), [now])
  const month = useMemo(() => progress('month', now), [now])
  const year = useMemo(() => progress('year', now), [now])

  return (
    <section className="stack">
      <h2>Weekly</h2>
      <SummaryCard {...week} />
      <h2>Monthly</h2>
      <SummaryCard {...month} />
      <h2>Yearly</h2>
      <SummaryCard {...year} />
    </section>
  )
}

function SummaryCard(s: ReturnType<typeof progress>) {
  return (
    <div className="card">
      <div className="row space">
        <div><strong>{s.period.toUpperCase()}</strong> {s.rangeStart} → {s.rangeEnd}</div>
        <div className="chips">
          <span className="chip">Tasks {s.tasks.completed}/{s.tasks.total} ({s.tasks.percent}%)</span>
          <span className="chip">Goals {s.goals.completed}/{s.goals.total} ({s.goals.percent}%)</span>
        </div>
      </div>
      {s.recommendation && <p className="muted">{s.recommendation}</p>}
    </div>
  )
}
