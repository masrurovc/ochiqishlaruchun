import type { T } from '~/lib/i18n'

export const intro = {
  title: ['Nimalar bilan ishlaydi', 'С чем работает', 'What it works with'] as T,
  lead: ['Printerdan soliq chekigacha. Bogʻlanmaganini ham ochiq yozdik.', 'От принтера до фискального чека. Чего пока нет, тоже написали прямо.', 'From printers to fiscal receipts. We also say plainly what is not connected yet.'] as T,
}
export const telegram = {
  title: ['Restoran Telegram ichida', 'Ресторан внутри Telegram', 'The restaurant inside Telegram'] as T,
  lead: ['Oʻzingizning botingiz ulanadi. Unga faqat siz ruxsat bergan odamlar kira oladi.', 'Подключается ваш собственный бот. Доступ только у тех, кому вы разрешили.', 'You connect a bot of your own. Only people you allow can use it.'] as T,
  points: [
    [['Hisobot', 'Отчёт', 'Report'], ['Kun, hafta yoki oy natijasi rasm va Excel fayl boʻlib keladi', 'Итоги дня, недели или месяца картинкой и файлом Excel', 'A day, week or month as a picture and an Excel file']],
    [['Ochiq hisoblar', 'Открытые счета', 'Open bills'], ['Koʻrish, taom qoʻshish, chegirma, yopish', 'Посмотреть, добавить блюдо, дать скидку, закрыть', 'Look, add a dish, give a discount, close']],
    [['Ishchilar', 'Сотрудники', 'People'], ['Savdosi, ish haqi, mukofot, jarima, yangi PIN', 'Продажи, зарплата, премии, штрафы, новый PIN', 'Sales, wages, bonuses, fines, a new PIN']],
    [['Xarajat', 'Расход', 'Expense'], ['«150 000 gaz ballon» deb yozsangiz, boʻldi', 'Просто напишите «150 000 газ»', 'Just write “150 000 gas”']],
    [['Taomlar', 'Блюда', 'Dishes'], ['Narxini oʻzgartirish, sotuvni toʻxtatish', 'Изменить цену, остановить продажу', 'Change a price, stop a sale']],
    [['Zaxira nusxa', 'Резервная копия', 'Backup'], ['Uzoqdan turib nusxa olish', 'Сделать копию издалека', 'Make a copy from afar']],
  ] as [T, T][],
}
export const fiscal = {
  sample: ['Namuna', 'Образец', 'Sample'] as T,
  title: ['Fiskal chek', 'Фискальный чек', 'Fiscal receipt'] as T,
  lead: ['Hisob yopilganda savdo MKFiscal dasturiga ketadi va chek pastida soliqning QR kodi chiqadi.', 'При закрытии счёта продажа уходит в программу MKFiscal, и внизу чека печатается налоговый QR-код.', 'When a bill closes, the sale goes to the MKFiscal program and the tax office’s QR code prints at the foot of the receipt.'] as T,
  points: [
    [['Nima kerak', 'Что нужно', 'What you need'], ['MKFiscal dasturi va fiskal modul restoranning oʻzida boʻlishi kerak', 'Программа MKFiscal и фискальный модуль должны быть у ресторана', 'The restaurant needs the MKFiscal program and a fiscal module of its own']],
    [['Javob boʻlmasa', 'Если нет ответа', 'If it does not answer'], ['Hisob baribir yopiladi, chek navbatda turadi va keyin oʻzi ketadi', 'Счёт всё равно закроется, чек подождёт в очереди и уйдёт сам', 'The bill still closes; the receipt waits in line and goes by itself']],
    [['MXIK kodlari', 'Коды ИКПУ', 'MXIK codes'], ['Har bir taomga alohida yoki hammasiga bitta umumiy kod', 'Для каждого блюда отдельно или один общий код', 'One for each dish, or one common code for all']],
  ] as [T, T][],
}
export const pay = {
  title: ['Toʻlov turlari', 'Виды оплаты', 'Kinds of payment'] as T,
  lead: ['Har biri kassada va hisobotda alohida hisoblanadi.', 'Каждый считается отдельно и в кассе, и в отчёте.', 'Each is counted on its own, at the till and in the reports.'] as T,
  note: ['Karta va ilova orqali toʻlov tushganini kassir oʻzi koʻrib tasdiqlaydi. Bank va toʻlov ilovalari bilan avtomatik tasdiqlash hozircha yoʻq.', 'Поступление по карте или через приложение кассир проверяет сам. Автоматического подтверждения от банков и платёжных приложений пока нет.', 'The cashier checks card and app payments themselves. There is no automatic confirmation from banks or payment apps yet.'] as T,
  list: [['Naqd pul', 'Наличные', 'Cash'], 'Uzcard', 'Humo', 'Click', 'Payme', 'Uzum', 'Paynet', 'UZQR', 'Visa', 'Mastercard', 'UnionPay', 'Alif', 'Anorbank', 'TBC', 'Oson', 'Beepul', 'Upay', 'Xazna', 'Paylov', 'MyUzcard', 'Zoomrad', ['Bank oʻtkazmasi', 'Банковский перевод', 'Bank transfer'], ['Qarzga', 'В долг', 'On credit'], ['Ballar', 'Баллы', 'Points']] as (string | T)[],
}
export const devices = {
  title: ['Qurilmalar', 'Устройства', 'Devices'] as T,
  rows: [
    [['Bosh kompyuter', 'Главный компьютер', 'Main computer'], ['Windows 10 yoki 11, 64-bit. 4 GB xotira va SSD boʻlsa tezroq', 'Windows 10 или 11, 64-бит. С 4 ГБ памяти и SSD быстрее', 'Windows 10 or 11, 64-bit. Faster with 4 GB of memory and an SSD']],
    [['Kassa va monoblok', 'Касса и моноблок', 'Till and touch computer'], ['Windows 10 yoki 11', 'Windows 10 или 11', 'Windows 10 or 11']],
    [['Android telefon', 'Телефон Android', 'Android phone'], ['Android 7 yoki yangiroq', 'Android 7 и новее', 'Android 7 or newer']],
    [['iPhone', 'iPhone', 'iPhone'], ['Restoran Wi-Fi tarmogʻidan oʻrnatiladi, App Store kerak emas', 'Ставится через Wi-Fi ресторана, App Store не нужен', 'Installed over the restaurant’s Wi-Fi, no App Store needed']],
    [['Chek printeri', 'Чековый принтер', 'Receipt printer'], ['ESC/POS: USB, tarmoq yoki boshqa kassaga ulangani. 80 va 58 mm', 'ESC/POS: USB, сетевой или подключённый к другой кассе. 80 и 58 мм', 'ESC/POS: USB, network or shared from another till. 80 and 58 mm']],
    [['Pul qutisi va skaner', 'Денежный ящик и сканер', 'Cash drawer and scanner'], ['Quti chek bilan ochiladi, shtrix-kod kassada oʻqiladi', 'Ящик открывается с чеком, штрихкод читается на кассе', 'The drawer opens with the receipt; barcodes are read at the till']],
  ] as [T, T][],
}
export const guest = {
  title: ['Mehmon uchun QR hisob', 'QR-счёт для гостя', 'A QR bill for guests'] as T,
  lead: ['Mehmon stoldagi kodni skanerlaydi va hisobi hozir qancha boʻlganini koʻradi. Hech narsa oʻrnatmaydi va hech narsani oʻzgartira olmaydi.', 'Гость сканирует код на столе и видит, сколько уже в счёте. Ничего не устанавливает и ничего не может изменить.', 'A guest scans the code on the table and sees the bill so far. Nothing to install, and nothing they can change.'] as T,
}
export const files = {
  title: ['Excel', 'Excel', 'Excel'] as T,
  lead: ['Menyuni fayldan kiritasiz, istalgan hisobotni faylga saqlaysiz. Hamma hisobot bitta kitobda ham chiqadi.', 'Меню загружается из файла, любой отчёт сохраняется в файл. Можно выгрузить всё одной книгой.', 'Load the menu from a file and save any report to one. Or take every report in a single workbook.'] as T,
}
