import { useEffect, useRef, useState } from 'react'
import Flag from '~/components/Flag'
import LiquidFilter from '~/components/LiquidFilter'
import { useLiquid } from '~/lib/liquid'
import s from './Island.module.css'

interface Props {
  home: string; page: string
  links: { page: string; label: string; href: string }[]
  langs: { code: string; name: string; short: string; html: string; flag: 'uz' | 'ru' | 'gb'; href: string; on: boolean }[]
  apply: { label: string; href: string }
  words: { menu: string; close: string; language: string; home: string; call: string }
  tel: string; phone: string
}

/** The navigation: one drop of glass that floats over the page and opens out of itself. */
export default function Island({ home, page, links, langs, apply, words, tel, phone }: Props) {
  const pane = useRef<HTMLDivElement>(null), bar = useRef<HTMLUListElement>(null), pick = useRef<HTMLDivElement>(null), sheet = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false), [tongue, setTongue] = useState(false), [under, setUnder] = useState(0), [drop, setDrop] = useState<{ x: number; w: number } | null>(null)
  const now = langs.find(l => l.on)!
  useLiquid(pane, 'island')

  useEffect(() => { setOpen(false); setTongue(false) }, [page, now.code])
  // The drop lies under the page that is open and runs to the link the mouse is on.
  const rest = () => { const a = bar.current?.querySelector<HTMLElement>('[aria-current]'); setDrop(a ? { x: a.offsetLeft, w: a.offsetWidth } : null) }
  useEffect(() => { rest(); document.fonts?.ready.then(rest); addEventListener('resize', rest); return () => removeEventListener('resize', rest) }, [page, now.code])
  useEffect(() => {
    if (!open && !tongue) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setTongue(false) } }
    const away = (e: PointerEvent) => { if (!pane.current?.contains(e.target as Node)) setOpen(false); if (!pick.current?.contains(e.target as Node) && !sheet.current?.contains(e.target as Node)) setTongue(false) }
    addEventListener('keydown', key); addEventListener('pointerdown', away); return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', away) }
  }, [open, tongue])

  return (
    <header className={s.sky}>
      <LiquidFilter id="island" />
      <div ref={pane} className={`${s.pane} ${open ? s.open : ''}`}>
        <div className={s.row}>
          <a href={home} className={s.brand} aria-label={`JohaPOS, ${words.home}`}><img src="/mark.webp" alt="" width="38" height="38" /><span>JohaPOS</span></a>
          <nav className={s.links} aria-label={words.menu}>
            <ul ref={bar} onPointerLeave={rest}>
              {drop && <li aria-hidden="true" className={s.drop} style={{ transform: `translateX(${drop.x}px)`, width: drop.w }} />}
              {links.map(l => <li key={l.page}><a href={l.href} aria-current={l.page === page ? 'page' : undefined} onPointerEnter={e => setDrop({ x: e.currentTarget.offsetLeft, w: e.currentTarget.offsetWidth })}>{l.label}</a></li>)}
            </ul>
          </nav>
          <div ref={pick} className={s.pick}>
            <button type="button" className={s.now} aria-expanded={tongue} aria-label={`${words.language}: ${now.name}`} onClick={() => { const b = pick.current!.getBoundingClientRect(); setUnder(Math.min(Math.max(b.left + b.width / 2, 118), document.documentElement.clientWidth - 118)); setTongue(!tongue); setOpen(false) }}><Flag of={now.flag} /><span>{now.short}</span><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2 4.2 6 8.2l4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          </div>
          <a href={apply.href} className={s.apply}>{apply.label}</a>
          <button type="button" className={s.burger} aria-expanded={open} aria-controls="island-menu" aria-label={open ? words.close : words.menu} onClick={() => { setOpen(!open); setTongue(false) }}><i /><i /></button>
        </div>
        <div id="island-menu" className={s.more} inert={!open}>
          <div>
            <ul className={s.big}>{links.map(l => <li key={l.page}><a href={l.href} aria-current={l.page === page ? 'page' : undefined}>{l.label}</a></li>)}</ul>
            <div className={s.foot}><a href={apply.href} className="button">{apply.label}</a><a href={`tel:${tel}`} className="button quiet">{phone}</a></div>
          </div>
        </div>
      </div>
      {/* Outside the pane, because glass cannot be laid over glass in one element. */}
      <div ref={sheet} className={s.tongues} style={{ left: under }} data-open={tongue || undefined} inert={!tongue}>
        <ul>{langs.map(l => <li key={l.code}><a href={l.href} hrefLang={l.html} lang={l.html} aria-current={l.on ? 'true' : undefined}><Flag of={l.flag} />{l.name}</a></li>)}</ul>
      </div>
    </header>
  )
}
