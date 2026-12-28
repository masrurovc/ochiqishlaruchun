import { useEffect, useId, useRef, useState, type SyntheticEvent } from 'react'
import s from './LeadForm.module.css'

type Key = 'head' | 'name' | 'phone' | 'place' | 'city' | 'size' | 'note' | 'optional' | 'send' | 'sending' | 'privacy' | 'errName' | 'errPhone' | 'failed' | 'many' | 'doneTitle' | 'done' | 'again'
interface Props { words: Record<Key, string>; sizes: string[]; lang: string; phone: string; tel: string }

/** 901234567 → 90 123 45 67. A number pasted with +998 or 998 loses it. */
const shape = (raw: string) => { let d = raw.replace(/\D/g, ''); if (d.length > 9 && d.startsWith('998')) d = d.slice(3); d = d.slice(0, 9); return [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ') }

export default function LeadForm({ words: w, sizes, lang, phone: ours, tel }: Props) {
  const id = useId(), done = useRef<HTMLHeadingElement>(null)
  const [f, setF] = useState({ name: '', phone: '', place: '', city: '', size: '', note: '', trap: '' }), [bad, setBad] = useState<{ name?: boolean; phone?: boolean }>({}), [state, setState] = useState<'write' | 'sending' | 'failed' | 'many' | 'done'>('write')
  useEffect(() => { if (state === 'done') done.current?.focus() }, [state])
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => { const v = k === 'phone' ? shape(e.target.value) : e.target.value; setF(x => ({ ...x, [k]: v })); if (k in bad) setBad(b => ({ ...b, [k]: false })) }

  async function send(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault(); if (state === 'sending') return
    const wrong = { name: f.name.trim().length < 2, phone: f.phone.replace(/\D/g, '').length !== 9 }; setBad(wrong)
    if (wrong.name || wrong.phone) { document.getElementById(`${id}-${wrong.name ? 'name' : 'phone'}`)?.focus(); return }
    setState('sending')
    try {
      const r = await fetch('/api/ariza', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...f, phone: '+998 ' + f.phone, lang }), signal: AbortSignal.timeout(15000) })
      setState(r.ok ? 'done' : r.status === 429 ? 'many' : 'failed')
    } catch { setState('failed') }
  }

  if (state === 'done') return (
    <div className={`sheet ${s.sheet} ${s.stamped}`}><div className={`paper ${s.paper}`}>
      <h3 ref={done} tabIndex={-1} className={s.big}>{w.doneTitle}</h3><hr />
      <div className="row"><span>{w.name}</span><b>{f.name}</b></div>{f.place && <div className="row"><span>{w.place}</span><b>{f.place}</b></div>}<hr />
      <p>{w.done}</p><p className={s.number}>+998 {f.phone}</p>
      <button type="button" className={s.again} onClick={() => { setF({ name: '', phone: '', place: '', city: '', size: '', note: '', trap: '' }); setState('write') }}>{w.again}</button>
    </div></div>)

  const box = (k: 'name' | 'place' | 'city', more: object = {}, must = false) => (
    <div className={s.field}><label htmlFor={`${id}-${k}`}>{w[k]}{!must && <small>{w.optional}</small>}</label><input id={`${id}-${k}`} name={k} value={f[k]} onChange={set(k)} maxLength={80} aria-invalid={(k === 'name' && bad.name) || undefined} aria-describedby={k === 'name' && bad.name ? `${id}-en` : undefined} {...more} />{k === 'name' && bad.name && <p id={`${id}-en`} className={s.wrong}>{w.errName}</p>}</div>)
  return (
    <div className={`sheet ${s.sheet}`}>
      <form className={`paper ${s.paper}`} noValidate onSubmit={send}>
        <h3 className={s.big}>{w.head}</h3><hr />
        {box('name', { autoComplete: 'name' }, true)}
        <div className={s.field}><label htmlFor={`${id}-phone`}>{w.phone}</label><div className={s.tel}><span aria-hidden="true">+998</span><input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="90 123 45 67" value={f.phone} onChange={set('phone')} aria-invalid={bad.phone || undefined} aria-describedby={bad.phone ? `${id}-ep` : undefined} /></div>{bad.phone && <p id={`${id}-ep`} className={s.wrong}>{w.errPhone}</p>}</div>
        <div className={s.two}>{box('place', { autoComplete: 'organization' })}{box('city', { autoComplete: 'address-level2' })}</div>
        <fieldset className={s.sizes}><legend>{w.size}<small>{w.optional}</small></legend>{sizes.map(z => <label key={z}><input type="radio" name="size" value={z} checked={f.size === z} onChange={set('size')} /><span>{z}</span></label>)}</fieldset>
        <div className={s.field}><label htmlFor={`${id}-note`}>{w.note}<small>{w.optional}</small></label><textarea id={`${id}-note`} name="note" rows={2} maxLength={600} value={f.note} onChange={set('note')} /></div>
        {/* Left empty by people, filled in by programs that send advertising. */}
        <input className="visually-hidden" name="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.trap} onChange={set('trap')} />
        {(state === 'failed' || state === 'many') && <p role="alert" className={s.failed}>{state === 'many' ? w.many : w.failed} <a href={`tel:${tel}`}>{ours}</a></p>}
        <button className={s.send} disabled={state === 'sending'}>{state === 'sending' ? w.sending : w.send}</button>
        <p className={s.small}>{w.privacy}</p>
      </form>
    </div>)
}
