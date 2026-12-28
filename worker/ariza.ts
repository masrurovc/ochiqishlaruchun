/** Takes a request from the site and passes it on to the owner's Telegram. Used by the Worker and, on Cloudflare Pages, by functions/api/ariza.ts. */
export interface Env {
  /** The key of the bot and the number of the chat it writes to. Both are secrets of the Cloudflare project; several chats are separated by commas. */
  TELEGRAM_BOT_TOKEN?: string
  TELEGRAM_CHAT_ID?: string
  /** At most five requests a minute from one address. Only Workers have it. */
  LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> }
}

const says = (status: number, body: object) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } })
const clean = (v: unknown, most: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, ' ').trim().slice(0, most) : '')
const safe = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const tongues: Record<string, string> = { uz: 'Oʻzbekcha', uzc: 'Ўзбекча', ru: 'Ruscha', en: 'Inglizcha' }

export async function ariza(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { allow: 'POST' } })
  // Only the site itself may send; another page cannot do it in a visitor's name.
  const origin = request.headers.get('origin'); if (origin && !origin.endsWith('//' + new URL(request.url).host)) return says(403, { error: 'origin' })
  if (Number(request.headers.get('content-length') ?? 0) > 8000) return says(413, { error: 'long' })
  if (env.LIMIT && !(await env.LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? 'none' })).success) return says(429, { error: 'many' })

  let b: Record<string, unknown>
  try { const x = await request.json(); if (typeof x !== 'object' || x === null || Array.isArray(x)) throw 0; b = x as Record<string, unknown> } catch { return says(400, { error: 'json' }) }
  // A field that no person sees was filled in: a machine. It is told that all went well and nothing is passed on.
  if (clean(b.trap, 100)) return says(200, { ok: true })
  const name = clean(b.name, 80), digits = clean(b.phone, 40).replace(/\D/g, ''), place = clean(b.place, 80), city = clean(b.city, 80), size = clean(b.size, 10), note = clean(b.note, 600)
  if (name.length < 2) return says(400, { error: 'name' }); if (!/^998\d{9}$/.test(digits)) return says(400, { error: 'phone' })
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) { console.error('ariza: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set'); return says(503, { error: 'setup' }) }

  const when = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Asia/Tashkent', dateStyle: 'short', timeStyle: 'short' }).format(new Date())
  const facts = [`👤 ${safe(name)}`, `📞 +${digits}`, place && `🍽 ${safe(place)}`, city && `📍 ${safe(city)}`, size && `🪑 Stollar: ${safe(size)}`, note && `💬 ${safe(note)}`].filter(Boolean)
  const text = ['🔔 <b>Saytdan yangi ariza</b>', '', ...facts, '', `🌐 ${tongues[clean(b.lang, 5)] ?? 'Oʻzbekcha'}, ${when}`].join('\n')
  const chats = env.TELEGRAM_CHAT_ID.split(',').map(x => x.trim()).filter(Boolean)
  const sent = await Promise.all(chats.map(async chat_id => {
    try {
      const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id, text, parse_mode: 'HTML', link_preview_options: { is_disabled: true } }), signal: AbortSignal.timeout(9000) })
      if (!r.ok) console.error('ariza: Telegram said', r.status, (await r.text()).slice(0, 200)); return r.ok
    } catch (e) { console.error('ariza: Telegram did not answer', e instanceof Error ? e.name : ''); return false }
  }))
  // The visitor hears "received" only if at least one person really got it.
  return sent.some(Boolean) ? says(200, { ok: true }) : says(502, { error: 'telegram' })
}
