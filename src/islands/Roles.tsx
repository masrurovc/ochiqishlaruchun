import { useId, useState } from 'react'
import s from './Roles.module.css'
interface Props { list: { id: string; name: string; phone: boolean; shots: { src: string; small: string }[]; points: string[] }[]; label: string }

export default function Roles({ list, label }: Props) {
  const [at, setAt] = useState(0), id = useId()
  const key = (e: React.KeyboardEvent) => { const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!step) return; e.preventDefault(); const n = (at + step + list.length) % list.length; setAt(n); document.getElementById(`${id}-${n}`)?.focus() }
  return (
    <div className={s.roles}>
      <div role="tablist" aria-label={label} className={s.names} onKeyDown={key}>
        {list.map((r, i) => <button key={r.id} id={`${id}-${i}`} role="tab" type="button" aria-selected={i === at} aria-controls={`${id}-panel`} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>{r.name}</button>)}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${at}`} className={s.panel}>
        <ul key={at} className={s.points}>{list[at].points.map(p => <li key={p}>{p}</li>)}</ul>
        <div className={s.stage}>
          {list.map((r, i) => <div key={r.id} className={s.shot} data-on={i === at || undefined} aria-hidden={i !== at}>{r.phone ? <div className={s.phones}>{r.shots.map(p => <div key={p.src} className="phone"><img src={p.small} srcSet={`${p.small} 400w, ${p.src} 640w`} sizes="260px" width="390" height="844" alt={r.name} loading="lazy" /></div>)}</div> : <div className="screen"><img src={r.shots[0].small} srcSet={`${r.shots[0].small} 860w, ${r.shots[0].src} 1600w`} sizes="(max-width: 860px) 92vw, 860px" width="1366" height="850" alt={r.name} loading="lazy" /></div>}</div>)}
        </div>
      </div>
    </div>
  )
}
