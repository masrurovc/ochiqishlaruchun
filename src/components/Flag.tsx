/** Drawn, because Windows shows no flags among its emoji. */
const five = (x: number, y: number, r: number) => [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.382 : r; return `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(2)} ${(y + q * Math.sin(a)).toFixed(2)}` }).join('') + 'Z'
const stars = ([[2, 0], [3, 0], [4, 0], [1, 1], [2, 1], [3, 1], [4, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2]] as const).map(([c, r]) => five(14.4 + c * 3.1, 3 + r * 2.75, 1.12)).join('')

export default function Flag({ of }: { of: 'uz' | 'ru' | 'gb' }) {
  return (
    <svg viewBox="0 0 48 32" width="24" height="16" aria-hidden="true" style={{ borderRadius: 3.5, flex: 'none', boxShadow: '0 0 0 1px #ffffff2e' }}>
      {of === 'uz' && <><path fill="#0099b5" d="M0 0h48v10.4H0z" /><path fill="#fff" d="M0 10.4h48v11.2H0z" /><path fill="#1eb53a" d="M0 21.6h48V32H0z" /><path fill="#ce1126" d="M0 10h48v1H0zM0 21h48v1H0z" /><circle cx="8.2" cy="5.1" r="3.9" fill="#fff" /><circle cx="9.7" cy="5.1" r="3.5" fill="#0099b5" /><path fill="#fff" d={stars} /></>}
      {of === 'ru' && <><path fill="#fff" d="M0 0h48v10.7H0z" /><path fill="#0039a6" d="M0 10.7h48v10.6H0z" /><path fill="#d52b1e" d="M0 21.3h48V32H0z" /></>}
      {of === 'gb' && <><path fill="#012169" d="M0 0h48v32H0z" /><path stroke="#fff" strokeWidth="6.4" d="M0 0l48 32M48 0L0 32" /><path stroke="#c8102e" strokeWidth="2.6" d="M0 0l48 32M48 0L0 32" /><path stroke="#fff" strokeWidth="10.6" d="M24 0v32M0 16h48" /><path stroke="#c8102e" strokeWidth="6.4" d="M24 0v32M0 16h48" /></>}
    </svg>
  )
}
