import { useEffect, useRef, useState } from 'react'
import s from './Gallery.module.css'
interface Props { shots: { id: string; phone: boolean; title: string; small: string; src: string }[]; words: { open: string; close: string; previous: string; next: string } }

export default function Gallery({ shots, words: w }: Props) {
  const [at, setAt] = useState<number | null>(null), box = useRef<HTMLDialogElement>(null), from = useRef(0)
  const step = (d: number) => setAt(a => (a === null ? a : (a + d + shots.length) % shots.length))
  useEffect(() => { const d = box.current!; if (at !== null && !d.open) d.showModal(); if (at === null && d.open) d.close(); document.documentElement.style.overflow = at === null ? '' : 'hidden'; return () => { document.documentElement.style.overflow = '' } }, [at])
  const x = at === null ? null : shots[at]
  return (
    <>
      <ul className={s.wall}>{shots.map((p, i) => <li key={p.id} data-phone={p.phone || undefined}><button type="button" onClick={() => setAt(i)} aria-label={`${p.title}. ${w.open}`}><span className={s.pic}><img src={p.small} alt="" width={p.phone ? 390 : 1366} height={p.phone ? 844 : 850} loading="lazy" decoding="async" /></span><span className={s.name}>{p.title}</span></button></li>)}</ul>
      <dialog ref={box} className={s.box} aria-label={x?.title} onClose={() => setAt(null)} onClick={e => { if (e.target === e.currentTarget) setAt(null) }} onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }} onPointerDown={e => { from.current = e.clientX }} onPointerUp={e => { const d = e.clientX - from.current; if (e.pointerType === 'touch' && Math.abs(d) > 60) step(d < 0 ? 1 : -1) }}>
        {x && <figure><img key={x.id} src={x.src} alt={x.title} width={x.phone ? 390 : 1366} height={x.phone ? 844 : 850} data-phone={x.phone || undefined} /><figcaption><button type="button" onClick={() => step(-1)} aria-label={w.previous}><Arrow d="M14.5 5 7.5 12l7 7" /></button><span>{x.title}</span><button type="button" onClick={() => step(1)} aria-label={w.next}><Arrow d="m9.5 5 7 7-7 7" /></button><button type="button" onClick={() => setAt(null)} aria-label={w.close}><Arrow d="M6 6l12 12M18 6 6 18" /></button></figcaption></figure>}
      </dialog>
    </>
  )
}
const Arrow = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
