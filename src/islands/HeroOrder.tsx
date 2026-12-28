import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react'
import { useRef, useState, type CSSProperties } from 'react'
import { frame } from '~/lib/ornament'
import { money } from '~/lib/i18n'
import s from './HeroOrder.module.css'

interface Props {
  dishes: { id: string; name: string; price: number; tone: string }[]
  words: Record<'table' | 'free' | 'busy' | 'closeBill' | 'empty' | 'goods' | 'count' | 'total' | 'service' | 'thanks' | 'sum' | 'hint', string>
}
// The colours the program itself gives to types of dishes.
const tones: Record<string, [line: string, ink: string, foot: string]> = { blue: ['#8fb0f0', '#1f4fc0', '#dfe8fb'], red: ['#dd9dab', '#9c2b45', '#f6e0e4'], gold: ['#e6c57e', '#7d5a10', '#fbf1da'], green: ['#97c7a8', '#1f6a41', '#e1f0e6'], violet: ['#b6a6de', '#57409c', '#eae5f6'], teal: ['#8fc3cb', '#1c626d', '#dff0f2'] }

/** A bill one can really write: the same dish cards, the same receipt, the same place that turns from grey to green. */
export default function HeroOrder({ dishes, words: w }: Props) {
  const still = useReducedMotion() ?? false
  const [bill, setBill] = useState({ no: 1, lines: [{ id: 'osh', n: 2 }, { id: 'achichuk', n: 1 }, { id: 'choy', n: 1 }], closed: false }), busy = useRef(false)
  const price = (id: string) => dishes.find(d => d.id === id)!, sum = bill.lines.reduce((a, l) => a + price(l.id).price * l.n, 0), service = Math.round(sum * 0.1), count = (id: string) => bill.lines.find(l => l.id === id)?.n ?? 0

  const add = (id: string) => { if (busy.current) return; setBill(b => ({ ...b, lines: b.lines.some(l => l.id === id) ? b.lines.map(l => (l.id === id ? { ...l, n: Math.min(l.n + 1, 99) } : l)) : [...b.lines, { id, n: 1 }] })) }
  const close = () => { if (busy.current || !bill.lines.length) return; busy.current = true; setBill(b => ({ ...b, closed: true })); setTimeout(() => { setBill(b => ({ no: b.no + 1, lines: [], closed: false })); busy.current = false }, still ? 900 : 1500) }

  return (
    <LazyMotion features={domAnimation}>
      <div className={s.order}>
        <div className={s.desk}>
          <div className={s.top}>
            <div className={s.place} data-free={!bill.lines.length || bill.closed || undefined} style={{ '--frame': frame('#ffffff'), '--frame2': frame('#8a93a8') } as CSSProperties}><strong>{w.table}</strong><span>{!bill.lines.length || bill.closed ? w.free : w.busy}</span></div>
            <p className={s.hint}>{w.hint}</p>
          </div>
          <div className={s.dishes}>
            {dishes.map(d => { const [line, ink, foot] = tones[d.tone], n = count(d.id); return (
              <button key={d.id} type="button" className={s.dish} data-on={(n > 0 && !bill.closed) || undefined} style={{ '--frame': frame(line), '--ink': ink, '--foot': foot, '--line': line } as CSSProperties} onClick={() => add(d.id)}>
                <span className={s.face}>{d.name}</span><span className={s.price}>{money(d.price)}</span>
                {n > 0 && !bill.closed && <m.b key={n} initial={still ? false : { scale: 1.7 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 520, damping: 20 }}>{n}</m.b>}
              </button>) })}
          </div>
        </div>
        <div className={s.printer}>
          <div className={s.slot} aria-hidden="true" />
          <div className={s.feed}>
            <AnimatePresence mode="popLayout">
              <m.div key={bill.no} className={`sheet ${bill.no === 1 ? s.first : ''}`} initial={bill.no === 1 || still ? false : { y: '-60%' }} animate={{ y: 0 }} exit={still ? { opacity: 0 } : { y: 190, x: 46, rotate: 9, opacity: 0 }} transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}>
                <div className={`paper ${s.paper}`} role="status">
                  <p className="title">Rayhon Milliy Taomlar</p><hr />
                  <div className={`${s.line} ${s.thin}`}><span>{w.goods}</span><span>{w.count}</span><span>{w.total}</span></div><hr />
                  {!bill.lines.length && <p className={s.empty}>{w.empty}</p>}
                  <AnimatePresence initial={false}>
                    {bill.lines.map(l => <m.div key={l.id} className={s.grow} initial={still ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}><div className={s.line}><span>{price(l.id).name}</span><span>{l.n}</span><span>{money(price(l.id).price * l.n)}</span></div></m.div>)}
                  </AnimatePresence>
                  <hr /><div className="row"><span>{w.service}</span><span>{money(service)}</span></div>
                  <div className="row big"><span>{w.total}</span><span>{money(sum + service)}</span></div>
                  <AnimatePresence>{bill.closed && <m.p className={s.thanks} initial={still ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.3 }}>{w.thanks}</m.p>}</AnimatePresence>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
          <button type="button" className={`button ${s.close}`} disabled={!bill.lines.length || bill.closed} onClick={close}>{w.closeBill}</button>
        </div>
      </div>
    </LazyMotion>
  )
}
