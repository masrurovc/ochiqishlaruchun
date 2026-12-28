import { useState } from 'react'
import s from './Offline.module.css'
interface Props { words: Record<'title' | 'lead' | 'on' | 'off' | 'toggle' | 'works' | 'waits', string>; rows: { name: string; needs: boolean }[] }

export default function Offline({ words: w, rows }: Props) {
  const [on, setOn] = useState(true)
  return (
    <div className={s.offline} data-on={on || undefined}>
      <div className={s.say}>
        <h2 className="h2">{w.title}</h2>
        <p className="lead">{w.lead}</p>
        <button type="button" role="switch" aria-checked={on} aria-label={w.toggle} className={s.switch} onClick={() => setOn(!on)}>
          <span className={s.track}><i /></span><span className={s.state} aria-hidden="true"><b>{w.on}</b><b>{w.off}</b></span>
        </button>
      </div>
      <ul className={s.rows} aria-live="polite">
        {rows.map((r, i) => <li key={r.name} data-wait={(r.needs && !on) || undefined} style={{ transitionDelay: `${i * 35}ms` }}><i aria-hidden="true" /><span>{r.name}</span><em>{r.needs && !on ? w.waits : w.works}</em></li>)}
      </ul>
    </div>
  )
}
