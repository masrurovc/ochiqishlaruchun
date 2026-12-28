# JohaPOS sayti

JohaPOS dasturini tanishtiradigan sayt: 7 sahifa, 4 til (oʻzbek lotin, oʻzbek kirill, rus, ingliz). Mijoz ariza qoldiradi, ariza Telegram orqali sizga keladi. Dasturni yuklab olish yoʻq.

Texnologiya: **Astro**, **React**, **TypeScript**, **Motion**. Joylashadigan joyi: **Cloudflare Workers**.

## Cloudflareʼga joylash

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Import a repository**.
2. GitHub repo sifatida `JohaPOOS` ni tanlang.
3. Sozlamalar:

   | Maydon | Qiymat |
   |---|---|
   | Project name | `johapos-sayt` |
   | Production branch | `website` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |

4. **Deploy** ni bosing. Sayt `johapos-sayt.<hisobingiz>.workers.dev` manzilida ochiladi.
5. Domen: loyiha → **Settings** → **Domains & Routes** → **Add** → **Custom domain** → `johapos.uz`, keyin yana `www.johapos.uz`.
   `api.johapos.uz` yozuviga tegmang: u markaziy serverniki.

## Arizalar Telegramga kelishi uchun

Loyiha → **Settings** → **Variables and Secrets** → **Add**, turi **Secret**:

| Nomi | Nima |
|---|---|
| `TELEGRAM_BOT_TOKEN` | @BotFather bergan token |
| `TELEGRAM_CHAT_ID` | Sizning Telegram ID raqamingiz. Bir necha kishi boʻlsa, vergul bilan: `111,222` |

Botga oldin bir marta `/start` yozing, aks holda bot sizga yoza olmaydi. Shu ikkisi kiritilmaguncha sayt ishlaydi, lekin ariza yuborilganda mijozga “yuborilmadi, qoʻngʻiroq qiling” deb chiqadi.

## Workers oʻrniga Pages ishlatilsa

**Create** → **Pages** → repo → branch `website`, build command `npm run build`, output directory `dist`. Xuddi shu ikkita secret kerak. Pagesʼda daqiqalik ariza cheklovi ishlamaydi.

## Oʻzgartirish

- Matn, narx, telefon, Telegram: `src/content/`. Har bir matn uch tilda yoziladi `['oʻzbekcha', 'ruscha', 'inglizcha']`, kirillchasi oʻzi yasaladi (`src/lib/i18n.ts`).
- Ekran rasmlari `public/shots/<til>/`, videolar `public/film/<til>/`. Hammasi dasturning oʻzidan olingan.
- Ariza qabul qilish: `worker/ariza.ts`.

```bash
npm install
npm run dev      # kompyuterda koʻrish: http://localhost:4321
npm run check    # xatolarni tekshirish
npm test         # ariza yuborish sinovlari
```

## Mualliflik

Dastur muallifi: Jahonbek Murodullayev. Fon suratlari: Wikimedia Commons, CC0 1.0 (Semenov Ivan, Athena Lam, www.Pixel.la, Patryk Sobczak, Jessie Beck, Paweł Wojciechowski, Chinh Le Duc). Shriftlar: Joha Display (Philosopher asosida), Onest, Noto Sans Mono, hammasi SIL OFL 1.1 litsenziyasida.
