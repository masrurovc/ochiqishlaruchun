import { useEffect, useRef, useState } from 'react'
import s from './Player.module.css'
interface Props { films: { id: string; phone: boolean; title: string; text: string; src: string; poster: string }[]; words: { choose: string; play: string; pause: string } }

/** Four short films of the program; when one ends the next begins. */
export default function Player({ films, words: w }: Props) {
  const [at, setAt] = useState(0), [run, setRun] = useState(false), [part, setPart] = useState(0), video = useRef<HTMLVideoElement>(null), stage = useRef<HTMLDivElement>(null), wants = useRef(true)
  const f = films[at]
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) wants.current = false; const see = new IntersectionObserver(([e]) => { const v = video.current; if (!v) return; if (e.isIntersecting && wants.current) v.play().catch(() => {}); else v.pause() }, { threshold: 0.35 }); see.observe(stage.current!); return () => see.disconnect() }, [])
  const go = (i: number) => { setPart(0); setAt(i); wants.current = true }
  const press = () => { const v = video.current!; if (v.paused) { wants.current = true; v.play() } else { wants.current = false; v.pause() } }
  return (
    <div className={s.player}>
      <div ref={stage} className={s.stage}>
        <div key={f.id} className={`${f.phone ? 'phone' : 'screen'} ${s.frame}`}>
          <div><video ref={video} src={f.src} poster={f.poster} width={f.phone ? 600 : 1280} height={f.phone ? 1298 : 800} muted playsInline autoPlay={at > 0 || run} preload="metadata" aria-label={f.title} onPlay={() => setRun(true)} onPause={() => setRun(false)} onTimeUpdate={e => setPart(e.currentTarget.currentTime / (e.currentTarget.duration || 1))} onEnded={() => go((at + 1) % films.length)} onClick={press} /></div>
        </div>
      </div>
      <div className={s.side}>
        <button type="button" className={s.play} onClick={press} aria-label={run ? w.pause : w.play}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d={run ? 'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z' : 'M8 4.8v14.4L19.6 12z'} /></svg><span>{run ? w.pause : w.play}</span></button>
        <ol aria-label={w.choose}>{films.map((x, i) => <li key={x.id}><button type="button" aria-current={i === at || undefined} onClick={() => go(i)}><strong>{x.title}</strong><span className={s.text}><span>{x.text}</span></span><i style={{ scale: `${i === at ? part : 0} 1` }} /></button></li>)}</ol>
      </div>
    </div>
  )
}
