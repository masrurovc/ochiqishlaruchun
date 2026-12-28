// npm test. Telegram is a stand-in here: nothing leaves the computer.
import { test, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { ariza, type Env } from './ariza.ts'

const real = globalThis.fetch, env: Env = { TELEGRAM_BOT_TOKEN: '1:T', TELEGRAM_CHAT_ID: '10, 20' }
let sent: { url: string; body: { chat_id: string; text: string; parse_mode: string } }[] = []
const telegram = (answer: (chat: string) => number) => { sent = []; globalThis.fetch = (async (url: string, o: { body: string }) => { const body = JSON.parse(o.body); sent.push({ url: String(url), body }); return new Response('{}', { status: answer(body.chat_id) }) }) as unknown as typeof fetch }
const post = (body: unknown, more: Record<string, string> = {}) => new Request('https://johapos.uz/api/ariza', { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://johapos.uz', ...more }, body: typeof body === 'string' ? body : JSON.stringify(body) })
const good = { name: 'Aziz', phone: '+998 90 123 45 67', place: 'Rayhon', city: 'Toshkent', size: '11–30', note: 'Ertaga <b>keling</b> & qoʻngʻiroq', lang: 'ru', trap: '' }
afterEach(() => { globalThis.fetch = real })

test('a request reaches every chat, with its signs made harmless', async () => {
  telegram(() => 200); const r = await ariza(post(good), env); assert.equal(r.status, 200); assert.deepEqual(sent.map(s => s.body.chat_id), ['10', '20'])
  const t = sent[0].body.text; for (const x of ['Aziz', '+998901234567', 'Rayhon', 'Toshkent', '11–30', 'Ertaga &lt;b&gt;keling&lt;/b&gt; &amp; qoʻngʻiroq', 'Ruscha']) assert.ok(t.includes(x), x); assert.ok(!t.includes('undefined') && !t.includes('false'))
})
test('only a name and a number are needed', async () => { telegram(() => 200); assert.equal((await ariza(post({ name: 'Aziz', phone: '998901234567' }), env)).status, 200); assert.ok(!sent[0].body.text.includes('🍽')) })
test('one chat that got it is enough, none is not', async () => { telegram(c => (c === '10' ? 403 : 200)); assert.equal((await ariza(post(good), env)).status, 200); telegram(() => 401); assert.equal((await ariza(post(good), env)).status, 502); globalThis.fetch = (async () => { throw new Error('down') }) as typeof fetch; assert.equal((await ariza(post(good), env)).status, 502) })
test('wrong input is refused and goes nowhere', async () => { telegram(() => 200); for (const [b, s] of [[{ ...good, name: ' ' }, 400], [{ ...good, phone: '+998 90 123' }, 400], [{ ...good, phone: '+7 901 234 56 78' }, 400], [{ ...good, name: 5 }, 400], ['{', 400], ['null', 400], ['[]', 400], [{ ...good, note: 'x'.repeat(9000) }, 413]] as const) assert.equal((await ariza(post(b, typeof b !== 'string' && 'note' in b && b.note.length > 8000 ? { 'content-length': '9200' } : {}), env)).status, s, JSON.stringify(b).slice(0, 60)); assert.equal(sent.length, 0) })
test('machines are told "fine" and nobody is disturbed', async () => { telegram(() => 200); assert.equal((await ariza(post({ ...good, trap: 'http://ad' }), env)).status, 200); assert.equal(sent.length, 0) })
test('other sites, other methods and too many requests', async () => { telegram(() => 200); assert.equal((await ariza(post(good, { origin: 'https://evil.example' }), env)).status, 403); assert.equal((await ariza(post(good, { origin: 'null' }), env)).status, 403); assert.equal((await ariza(new Request('https://johapos.uz/api/ariza'), env)).status, 405); assert.equal((await ariza(post(good), { ...env, LIMIT: { limit: async () => ({ success: false }) } })).status, 429); assert.equal(sent.length, 0) })
test('without the secrets the visitor is not told that it was sent', async () => { assert.equal((await ariza(post(good), {})).status, 503) })
