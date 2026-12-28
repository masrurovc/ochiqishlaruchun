/** Four languages. Texts are written in three (Uzbek Latin, Russian, English); Uzbek Cyrillic is made from the Latin while the site is built. */
export const langs = ['uz', 'uzc', 'ru', 'en'] as const
export type Lang = (typeof langs)[number]
export type T = readonly [uz: string, ru: string, en: string]

export const about: Record<Lang, { path: string; html: string; name: string; short: string; flag: 'uz' | 'ru' | 'gb'; og: string }> = {
  uz: { path: '', html: 'uz-Latn', name: 'Oʻzbekcha', short: 'Oʻz', flag: 'uz', og: 'uz_UZ' },
  uzc: { path: 'uz-cyrl', html: 'uz-Cyrl', name: 'Ўзбекча', short: 'Ўз', flag: 'uz', og: 'uz_UZ' },
  ru: { path: 'ru', html: 'ru', name: 'Русский', short: 'Рус', flag: 'ru', og: 'ru_RU' },
  en: { path: 'en', html: 'en', name: 'English', short: 'Eng', flag: 'gb', og: 'en_GB' },
}

export const pages = ['', 'imkoniyatlar', 'demo', 'integratsiyalar', 'narxlar', 'savollar', 'ariza'] as const
export type PageKey = (typeof pages)[number]
export const url = (lang: Lang, page: PageKey) => '/' + [about[lang].path, page].filter(Boolean).map(p => p + '/').join('')
export const paths = () => langs.map(lang => ({ params: { lang: about[lang].path || undefined }, props: { lang } }))

export const say = (lang: Lang, t: T): string => (lang === 'ru' ? t[1] : lang === 'en' ? t[2] : lang === 'uzc' ? cyrillic(t[0]) : t[0])
export const teller = (lang: Lang) => (t: T) => say(lang, t)
/** 599000 → "599 000" with spaces that never break. */
export const money = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0')

// Names stay in Latin letters; an Uzbek ending after them does not.
const names = ['JohaPOS', 'MKFiscal', 'Telegram', 'Android', 'Windows', 'iPhone', 'iOS', 'Safari', 'Store', 'App', 'Excel', 'Click', 'Payme', 'Uzcard', 'Humo', 'Paynet', 'Uzum', 'Visa', 'Mastercard', 'QR', 'PIN', 'CSV', 'PDF', 'USB', 'SSD', 'VIP', 'MXIK', 'Coca', 'Cola', 'ESC', 'POS', 'Multikassa', 'Google']
// Words that came through Russian and keep its spelling.
const loans: [RegExp, string][] = [
  [/kompyuter/gi, 'компьютер'], [/kuryer/gi, 'курьер'], [/ofitsiant/gi, 'официант'], [/integratsiya/gi, 'интеграция'], [/litsenziya/gi, 'лицензия'], [/tranzaksiya/gi, 'транзакция'], [/funksiya/gi, 'функция'], [/aksiya/gi, 'акция'], [/retsept/gi, 'рецепт'],
  [/dekabr/gi, 'декабрь'], [/sentabr/gi, 'сентябрь'], [/noyabr/gi, 'ноябрь'], [/versiya/gi, 'версия'], [/instruksiya/gi, 'инструкция'], [/konstitutsiya/gi, 'конституция'],
]
const pairs: [string, string][] = [['yoʻ', 'йў'], ['oʻ', 'ў'], ['gʻ', 'ғ'], ['sh', 'ш'], ['ch', 'ч'], ['ya', 'я'], ['yo', 'ё'], ['yu', 'ю'], ['ye', 'е'], ['ʼ', 'ъ']]
const from = 'abdefghijklmnopqrstuvxyz', to = 'абдефгҳижклмнопқрстувхйз'
const cased = (like: string, s: string) => (like[0] !== like[0].toLowerCase() ? s[0].toUpperCase() + s.slice(1) : s)

function word(w: string): string {
  if (w === 'Wi' || w === 'Fi') return w
  const name = names.filter(n => w.startsWith(n)).sort((a, b) => b.length - a.length)[0]
  if (name) return name + (w.length > name.length ? word(w.slice(name.length).replace(/^ʼ/, '')) : '')
  let s = w
  for (const [a, b] of loans) s = s.replace(a, x => cased(x, b))
  s = s.replace(/^e/, 'э').replace(/^E/, 'Э').replace(/([aoueiAOUEI])e/g, '$1э')
  for (const [a, b] of pairs) s = s.replace(new RegExp(a, 'gi'), x => cased(x, b))
  return [...s].map(c => { const i = from.indexOf(c.toLowerCase()); return i < 0 ? c : cased(c, to[i]) }).join('')
}
/** The same rules as in the program itself (L.Cyrillic). Tags and addresses are left alone. */
export const cyrillic = (text: string) => text.replace(/<[^>]+>|https?:\S+|@\w+|[A-Za-zʻʼ]+/g, m => (/^[<@]|^http/.test(m) ? m : word(m)))
