import type { T } from '~/lib/i18n'

export const contact = { phone: '+998 20 002 05 57', tel: '+998200020557', telegram: 'JohaPOS_Admin' }

export const nav: { page: 'imkoniyatlar' | 'demo' | 'integratsiyalar' | 'narxlar' | 'savollar'; label: T }[] = [
  { page: 'imkoniyatlar', label: ['Imkoniyatlar', 'Возможности', 'Features'] },
  { page: 'demo', label: ['Demo', 'Демо', 'Demo'] },
  { page: 'integratsiyalar', label: ['Integratsiyalar', 'Интеграции', 'Integrations'] },
  { page: 'narxlar', label: ['Narxlar', 'Цены', 'Pricing'] },
  { page: 'savollar', label: ['Savollar', 'Вопросы', 'Questions'] },
]

export const ui = {
  apply: ['Ariza qoldirish', 'Оставить заявку', 'Request a visit'],
  watch: ['Demoni koʻrish', 'Смотреть демо', 'Watch the demo'],
  menu: ['Menyu', 'Меню', 'Menu'],
  close: ['Yopish', 'Закрыть', 'Close'],
  language: ['Til', 'Язык', 'Language'],
  home: ['Bosh sahifa', 'Главная', 'Home'],
  skip: ['Asosiy qismga oʻtish', 'Перейти к содержанию', 'Skip to content'],
  sum: ['soʻm', 'сум', 'soum'],
  author: ['Dastur muallifi: Jahonbek Murodullayev', 'Автор программы: Jahonbek Murodullayev', 'Author of the program: Jahonbek Murodullayev'],
  call: ['Qoʻngʻiroq qilish', 'Позвонить', 'Call us'],
  write: ['Telegram orqali yozish', 'Написать в Telegram', 'Write on Telegram'],
  previous: ['Oldingi', 'Предыдущий', 'Previous'],
  next: ['Keyingi', 'Следующий', 'Next'],
} satisfies Record<string, T>

export const meta: Record<string, { title: T; description: T }> = {
  '': {
    title: ['JohaPOS: restoran uchun kassa va boshqaruv dasturi', 'JohaPOS: программа для кассы и управления рестораном', 'JohaPOS: till and management program for restaurants'],
    description: ['Buyurtma, kassa, ombor, ish haqi va hisobotlar bitta dasturda. Internetsiz ham ishlaydi. Ariza qoldiring, borib oʻrnatib beramiz.', 'Заказы, касса, склад, зарплата и отчёты в одной программе. Работает и без интернета. Оставьте заявку, мы приедем и установим.', 'Orders, till, stock, wages and reports in one program. Works without the internet. Leave a request and we come and install it.'],
  },
  imkoniyatlar: {
    title: ['Imkoniyatlar', 'Возможности', 'Features'],
    description: ['JohaPOS nima qila oladi: zal, kassa, menyu, ombor, ishchilar, hisobotlar va zaxira nusxa.', 'Что умеет JohaPOS: зал, касса, меню, склад, сотрудники, отчёты и резервные копии.', 'What JohaPOS can do: hall, till, menu, stock, people, reports and backups.'],
  },
  demo: {
    title: ['Demo: video va rasmlar', 'Демо: видео и снимки экрана', 'Demo: films and screens'],
    description: ['JohaPOS ichidan olingan videolar va ekran rasmlari.', 'Видео и снимки экранов из самой программы JohaPOS.', 'Films and screens taken from the JohaPOS program itself.'],
  },
  integratsiyalar: {
    title: ['Integratsiyalar', 'Интеграции', 'Integrations'],
    description: ['Printerlar, Telegram bot, MKFiscal, QR hisob, Excel va toʻlov turlari.', 'Принтеры, бот в Telegram, MKFiscal, QR-счёт, Excel и виды оплаты.', 'Printers, Telegram bot, MKFiscal, QR bill, Excel and kinds of payment.'],
  },
  narxlar: {
    title: ['Narxlar', 'Цены', 'Pricing'],
    description: ['Oyiga 599 000 soʻm. 6 oylik va yillik obunada 12% arzon. Har bir tarifda hamma imkoniyat bor.', '599 000 сум в месяц. При оплате за полгода или год на 12% дешевле. В каждом тарифе доступно всё.', '599 000 soum a month. 12% less when paid for half a year or a year. Every plan has everything.'],
  },
  savollar: {
    title: ['Koʻp beriladigan savollar', 'Частые вопросы', 'Frequent questions'],
    description: ['Internetsiz ishlaydimi, qanday kompyuter kerak, obuna tugasa nima boʻladi va boshqa savollarga javoblar.', 'Работает ли без интернета, какой нужен компьютер, что будет после окончания подписки и другие ответы.', 'Does it work without the internet, which computer is needed, what happens when the subscription ends, and more.'],
  },
  ariza: {
    title: ['Ariza qoldirish', 'Оставить заявку', 'Request a visit'],
    description: ['Ism va telefon raqamingizni yozing. Bogʻlanamiz, borib oʻrnatib beramiz.', 'Напишите имя и номер телефона. Мы свяжемся с вами, приедем и установим.', 'Leave your name and phone number. We get in touch, come over and install.'],
  },
}

export const hero = {
  title: ['Restoraningizning butun ishi bitta dasturda', 'Вся работа ресторана в одной программе', 'Your whole restaurant in one program'] as T,
  lead: ['Buyurtma, kassa, ombor, ish haqi va hisobotlar. Internet uzilsa ham ishlayveradi. Oʻzimiz borib oʻrnatib beramiz.', 'Заказы, касса, склад, зарплата и отчёты. Работает, даже если пропал интернет. Мы сами приедем и установим.', 'Orders, till, stock, wages and reports. It keeps working when the internet does not. We come and install it ourselves.'] as T,
  hint: ['Taomni bosing, chek oʻzi yoziladi', 'Нажмите на блюдо, чек напечатается сам', 'Touch a dish and the receipt writes itself'] as T,
  table: ['Stol 3', 'Стол 3', 'Table 3'] as T,
  free: ['boʻsh', 'свободен', 'free'] as T,
  busy: ['band', 'занят', 'busy'] as T,
  closeBill: ['Hisobni yopish', 'Закрыть счёт', 'Close the bill'] as T,
  empty: ['Hisob boʻsh. Taomni bosing.', 'Счёт пуст. Нажмите на блюдо.', 'The bill is empty. Touch a dish.'] as T,
  goods: ['Taom', 'Блюдо', 'Dish'] as T, count: ['Soni', 'Кол.', 'Qty'] as T, total: ['Jami', 'Итого', 'Total'] as T, service: ['Xizmat haqi 10%', 'Обслуживание 10%', 'Service 10%'] as T,
  thanks: ['Buyurtmangiz uchun rahmat!', 'Спасибо за ваш заказ!', 'Thank you for your order!'] as T,
  dishes: [
    { id: 'osh', name: ['Toʻy oshi', 'Плов свадебный', 'Wedding plov'], price: 45000, tone: 'blue' },
    { id: 'shashlik', name: ['Qoʻy shashlik', 'Шашлык из баранины', 'Lamb shashlik'], price: 22000, tone: 'red' },
    { id: 'somsa', name: ['Tandir somsa', 'Самса тандырная', 'Tandoor somsa'], price: 12000, tone: 'gold' },
    { id: 'achichuk', name: ['Achichuk', 'Ачичук', 'Achichuk'], price: 15000, tone: 'green' },
    { id: 'choy', name: ['Koʻk choy', 'Чай зелёный', 'Green tea'], price: 6000, tone: 'violet' },
    { id: 'manti', name: ['Manti', 'Манты', 'Manti'], price: 38000, tone: 'teal' },
  ] as { id: string; name: T; price: number; tone: string }[],
}

export const evening = {
  title: ['Bitta stolning bir oqshomi', 'Один вечер одного стола', 'One evening of one table'] as T,
  lead: ['Mehmon oʻtirganidan egasi hisobotni koʻrgunicha. Rasmlar dasturning oʻzidan olingan.', 'От прихода гостя до отчёта у владельца. Снимки сделаны в самой программе.', 'From the guest sitting down to the owner reading the report. The pictures come from the program itself.'] as T,
  steps: [
    { time: '19:02', kind: 'phone', title: ['Ofitsiant telefonida yozadi', 'Официант записывает в телефоне', 'The waiter takes it on a phone'], text: ['Joyni, keyin taomlarni bosadi. Daftar ham, kassaga yugurish ham kerak emas.', 'Нажимает на стол, потом на блюда. Не нужен ни блокнот, ни беготня к кассе.', 'Touches the table, then the dishes. No notepad and no running to the till.'] },
    { time: '19:03', kind: 'ticket', title: ['Oshxonada chek chiqadi', 'На кухне выходит чек', 'The kitchen gets its ticket'], text: ['Har bir taom turi oʻz printeridan chiqadi: shashlik mangalga, choy barga.', 'Каждый вид блюд выходит на своём принтере: шашлык на мангал, чай в бар.', 'Each type of dish prints where it is made: shashlik at the grill, tea at the bar.'] },
    { time: '20:41', kind: 'desk', title: ['Kassir hisobni bir bosishda yopadi', 'Кассир закрывает счёт одним нажатием', 'The cashier closes the bill in one touch'], text: ['Naqd, karta, Click yoki bir nechtasi birga. Chek chiqadi, joy yana boʻshaydi.', 'Наличные, карта, Click или всё вместе. Чек выходит, стол снова свободен.', 'Cash, card, Click or several together. The receipt prints and the table is free again.'] },
    { time: '23:10', kind: 'bot', title: ['Egasi kunni Telegram orqali koʻradi', 'Владелец видит день в Telegram', 'The owner sees the day in Telegram'], text: ['Jami pul, sof foyda va ochiq hisoblar bitta rasmda keladi.', 'Выручка, чистая прибыль и открытые счета приходят одной картинкой.', 'Takings, net profit and open bills arrive as one picture.'] },
  ] as { time: string; kind: 'phone' | 'ticket' | 'desk' | 'bot'; title: T; text: T }[],
  ticket: { place: ['1-qavat, 3-stol', '1 этаж, стол 3', 'Floor 1, table 3'] as T, printer: ['Mangal', 'Мангал', 'Grill'] as T, waiter: ['Ofitsiant', 'Официант', 'Waiter'] as T, items: [[['Qoʻy shashlik', 'Шашлык из баранины', 'Lamb shashlik'], 4], [['Mol shashlik', 'Шашлык из говядины', 'Beef shashlik'], 2]] as [T, number][], note: ['Piyozsiz', 'Без лука', 'No onion'] as T },
}

export const offline = {
  title: ['Internet oʻchsa, restoran toʻxtamaydi', 'Пропал интернет, а ресторан работает', 'The internet stops. The restaurant does not.'] as T,
  lead: ['Dastur bulutda emas, restoranning oʻz kompyuterida turadi. Kassa va telefonlar unga Wi-Fi orqali ulanadi. Oʻchirib koʻring.', 'Программа стоит не в облаке, а на компьютере самого ресторана. Кассы и телефоны подключаются к нему по Wi-Fi. Попробуйте выключить.', 'The program lives on the restaurant’s own computer, not in a cloud. Tills and phones reach it over Wi-Fi. Try switching it off.'] as T,
  on: ['Internet bor', 'Интернет есть', 'Internet is on'] as T, off: ['Internet yoʻq', 'Интернета нет', 'Internet is off'] as T, toggle: ['Internetni oʻchirish yoki yoqish', 'Выключить или включить интернет', 'Switch the internet off or on'] as T,
  works: ['ishlayapti', 'работает', 'working'] as T, waits: ['internet kelganda oʻzi ketadi', 'уйдёт само, когда появится интернет', 'goes by itself once it is back'] as T,
  rows: [
    { name: ['Buyurtma olish', 'Приём заказов', 'Taking orders'], needs: false },
    { name: ['Oshxona va chek printerlari', 'Принтеры кухни и чеков', 'Kitchen and receipt printers'], needs: false },
    { name: ['Kassa va hisob yopish', 'Касса и закрытие счетов', 'Till and closing bills'], needs: false },
    { name: ['Ombor va retseptlar', 'Склад и рецепты', 'Stock and recipes'], needs: false },
    { name: ['Hisobotlar va ish haqi', 'Отчёты и зарплата', 'Reports and wages'], needs: false },
    { name: ['Telegram xabarlari', 'Сообщения в Telegram', 'Telegram messages'], needs: true },
  ] as { name: T; needs: boolean }[],
}

export const roles = {
  title: ['Har kim faqat oʻz ishini koʻradi', 'Каждый видит только свою работу', 'Everyone sees only their own work'] as T,
  more: ['Hamma imkoniyatlar', 'Все возможности', 'All features'] as T,
  list: [
    { id: 'waiter', shot: '', phone: true, name: ['Ofitsiant', 'Официант', 'Waiter'], points: [['Boʻsh joy yashil, band joy kulrang', 'Свободный стол зелёный, занятый серый', 'A free table is green, a busy one grey'], ['Miqdor yoki summa bilan yozadi: 90 000 soʻmlik osh', 'Записывает количеством или суммой: плова на 90 000 сум', 'Orders by amount or by money: plov for 90 000 soum'], ['Oʻz hisoblarini va bugun keltirgan pulini koʻradi', 'Видит свои счета и сколько принёс сегодня', 'Sees their own bills and what they brought in today']] },
    { id: 'cashier', shot: 'orders', phone: false, name: ['Kassir', 'Кассир', 'Cashier'], points: [['Hamma ochiq hisob bitta sahifada, har biri ofitsiantining rangida', 'Все открытые счета на одной странице, каждый в цвете своего официанта', 'All open bills on one page, each in its waiter’s colour'], ['Bitta hisobni bir necha toʻlov turi bilan yopadi', 'Закрывает один счёт несколькими видами оплаты', 'Closes one bill with several kinds of payment'], ['Smena oxirida farq boʻlsa, dastur oʻzi aytadi', 'Если в конце смены не сходится, программа сама скажет', 'If the drawer does not add up, the program says so']] },
    { id: 'admin', shot: 'workers', phone: false, name: ['Administrator', 'Администратор', 'Administrator'], points: [['Kim nima qila olishini oʻzi belgilaydi', 'Сам решает, кому что можно', 'Decides who may do what'], ['Oshxonaga ketgan taomni faqat uning PIN kodi bilan bekor qilish mumkin', 'Блюдо, ушедшее на кухню, отменяется только с его PIN-кодом', 'A dish already sent to the kitchen is cancelled only with their PIN'], ['Ish haqi, avans va ishchi qarzi oʻzi hisoblanadi', 'Зарплата, авансы и долги считаются сами', 'Wages, advances and debts work themselves out']] },
    { id: 'owner', shot: 'reports', phone: false, name: ['Egasi', 'Владелец', 'Owner'], points: [['Tushum, xarajat va sof foyda bir qarashda', 'Выручка, расходы и чистая прибыль с одного взгляда', 'Takings, costs and net profit at a glance'], ['Restoranni uzoqdan, Telegram bot orqali boshqaradi', 'Управляет рестораном издалека через бота в Telegram', 'Runs the restaurant from afar through a Telegram bot'], ['Kim, qachon, nima qilgani tarixda qoladi', 'Кто, когда и что сделал, остаётся в журнале', 'Who did what and when stays in the log']] },
  ] as { id: string; shot: string; phone: boolean; name: T; points: T[] }[],
}

export const works = {
  title: ['Bor uskunangiz bilan ishlaydi', 'Работает с вашим оборудованием', 'Works with what you already have'] as T,
  more: ['Hamma integratsiyalar', 'Все интеграции', 'All integrations'] as T,
  rows: [
    [['Kompyuter va monoblok', 'Компьютер и моноблок', 'Computers and touch tills'], ['Windows 10 va 11', 'Windows 10 и 11', 'Windows 10 and 11']],
    [['Ofitsiant telefoni', 'Телефон официанта', 'Waiter’s phone'], ['Android va iPhone', 'Android и iPhone', 'Android and iPhone']],
    [['Chek printeri', 'Чековый принтер', 'Receipt printer'], ['USB va tarmoq', 'USB и сеть', 'USB and network']],
    [['Fiskal chek', 'Фискальный чек', 'Fiscal receipt'], ['MKFiscal orqali', 'через MKFiscal', 'through MKFiscal']],
    [['Uzoqdan boshqarish', 'Управление издалека', 'Remote control'], ['Telegram bot', 'бот в Telegram', 'Telegram bot']],
    [['Mehmon hisobi', 'Счёт гостя', 'Guest’s bill'], ['stoldagi QR kod', 'QR-код на столе', 'QR code on the table']],
    [['Menyu va hisobot', 'Меню и отчёты', 'Menu and reports'], ['Excel', 'Excel', 'Excel']],
  ] as [T, T][],
}

export const install = {
  title: ['Oʻrnatish bizning ishimiz', 'Установка на нас', 'Installing is our job'] as T,
  lead: ['Dasturni oʻzingiz yuklab oʻrnatishingiz kerak emas.', 'Вам не нужно ничего скачивать и устанавливать.', 'There is nothing for you to download or set up.'] as T,
  steps: [
    { title: ['Ariza qoldirasiz', 'Вы оставляете заявку', 'You leave a request'], text: ['Ism va telefon raqami yetarli.', 'Достаточно имени и номера телефона.', 'A name and a phone number are enough.'] },
    { title: ['Bogʻlanamiz', 'Мы связываемся с вами', 'We get in touch'], text: ['Restoraningiz haqida soʻraymiz va qulay kunni kelishamiz.', 'Спросим о ресторане и договоримся об удобном дне.', 'We ask about your restaurant and agree on a day.'] },
    { title: ['Borib oʻrnatamiz', 'Приезжаем и устанавливаем', 'We come and install'], text: ['Kompyuter, printer va telefonlaringizda ishga tushirib beramiz.', 'Запустим всё на ваших компьютерах, принтерах и телефонах.', 'We get it running on your computers, printers and phones.'] },
  ] as { title: T; text: T }[],
}

export const plans = {
  title: ['Bitta narx, hamma imkoniyat', 'Одна цена, все возможности', 'One price, everything included'] as T,
  lead: ['Tariflar faqat muddati bilan farq qiladi. Kassa va telefonlar soni narxga taʼsir qilmaydi.', 'Тарифы отличаются только сроком. Число касс и телефонов на цену не влияет.', 'Plans differ only in length. The number of tills and phones does not change the price.'] as T,
  receipt: ['Obuna', 'Подписка', 'Subscription'] as T, term: ['Muddat', 'Срок', 'Term'] as T, perMonth: ['Bir oyga', 'За месяц', 'Per month'] as T, saved: ['Tejaysiz', 'Экономия', 'You save'] as T, due: ['JAMI', 'ИТОГО', 'TOTAL'] as T, every: ['Hamma imkoniyat', 'Все возможности', 'All features'] as T, included: ['bor', 'есть', 'yes'] as T, install: ['Borib oʻrnatish', 'Установка с выездом', 'On-site installation'] as T,
  list: [
    { id: 'month', months: 1, price: 599000, name: ['Oylik', 'Месяц', 'Monthly'], term: ['1 oy', '1 месяц', '1 month'] },
    { id: 'half', months: 6, price: 3160000, name: ['6 oylik', 'Полгода', 'Half a year'], term: ['6 oy', '6 месяцев', '6 months'] },
    { id: 'year', months: 12, price: 6320000, name: ['Yillik', 'Год', 'Yearly'], term: ['12 oy', '12 месяцев', '12 months'] },
  ] as { id: string; months: number; price: number; name: T; term: T }[],
  allTitle: ['Har bir tarifda bor', 'Есть в каждом тарифе', 'In every plan'] as T,
  all: [
    ['Kassa, zal va ofitsiant telefonlari', 'Касса, зал и телефоны официантов', 'Till, hall and waiters’ phones'], ['Menyu, aksiyalar va qoldiq', 'Меню, акции и остатки', 'Menu, offers and what is left'], ['Ombor, retsept va tannarx', 'Склад, рецепты и себестоимость', 'Stock, recipes and cost'], ['Ish haqi va ishchi qarzi', 'Зарплата и долги сотрудников', 'Wages and staff debts'], ['20 dan ortiq hisobot', 'Более 20 отчётов', 'More than 20 reports'], ['Telegram bot', 'Бот в Telegram', 'Telegram bot'], ['MKFiscal bilan ulanish', 'Подключение к MKFiscal', 'Connection to MKFiscal'], ['Yangilanishlar', 'Обновления', 'Updates'], ['Zaxira nusxa va tiklash', 'Резервные копии и восстановление', 'Backups and restore'], ['4 til', '4 языка', '4 languages'],
  ] as T[],
  payTitle: ['Toʻlov qanday qilinadi', 'Как проходит оплата', 'How you pay'] as T,
  pay: ['Obuna tugashiga 5 kun qolganda dastur eslatadi. Dasturning oʻzida karta raqami chiqadi: pul oʻtkazasiz, chekini biriktirasiz, biz tasdiqlaymiz.', 'За 5 дней до окончания подписки программа напомнит. Номер карты показан прямо в программе: переводите деньги, прикладываете чек, мы подтверждаем.', 'Five days before the subscription ends the program reminds you. It shows a card number: you transfer, attach the receipt, and we confirm.'] as T,
}

export const form = {
  title: ['Ariza qoldiring', 'Оставьте заявку', 'Leave a request'] as T,
  lead: ['Bogʻlanamiz, dasturni koʻrsatamiz va borib oʻrnatib beramiz.', 'Свяжемся, покажем программу, приедем и установим.', 'We get in touch, show you the program, come over and install it.'] as T,
  head: ['Ariza', 'Заявка', 'Request'] as T,
  name: ['Ismingiz', 'Ваше имя', 'Your name'] as T, phone: ['Telefon raqamingiz', 'Номер телефона', 'Phone number'] as T, place: ['Restoran nomi', 'Название ресторана', 'Restaurant name'] as T, city: ['Shahar yoki tuman', 'Город или район', 'City or district'] as T,
  size: ['Nechta stol bor', 'Сколько столов', 'How many tables'] as T, sizes: ['1–10', '11–30', '31+'], note: ['Izoh', 'Комментарий', 'Comment'] as T, optional: ['ixtiyoriy', 'необязательно', 'optional'] as T,
  send: ['Ariza qoldirish', 'Оставить заявку', 'Send the request'] as T, sending: ['Yuborilmoqda', 'Отправляем', 'Sending'] as T,
  privacy: ['Raqamingiz faqat siz bilan bogʻlanish uchun kerak.', 'Номер нужен только для связи с вами.', 'Your number is used only to contact you.'] as T,
  errName: ['Ismingizni yozing', 'Напишите имя', 'Write your name'] as T, errPhone: ['Raqamni toʻliq yozing: +998 va 9 ta raqam', 'Введите номер полностью: +998 и 9 цифр', 'Write the whole number: +998 and 9 digits'] as T,
  failed: ['Ariza yuborilmadi. Internetni tekshirib, yana bosing yoki bizga qoʻngʻiroq qiling:', 'Заявка не отправлена. Проверьте интернет и нажмите ещё раз или позвоните нам:', 'The request was not sent. Check the connection and try again, or call us:'] as T,
  many: ['Juda koʻp urinish boʻldi. Bir daqiqadan keyin yana bosing yoki qoʻngʻiroq qiling:', 'Слишком много попыток. Попробуйте через минуту или позвоните:', 'Too many tries. Try again in a minute or call:'] as T,
  doneTitle: ['Ariza qabul qilindi', 'Заявка принята', 'Request received'] as T, done: ['Tez orada shu raqamga bogʻlanamiz:', 'Скоро свяжемся с вами по номеру:', 'We will soon contact you at:'] as T, again: ['Yana bitta ariza', 'Ещё одна заявка', 'Another request'] as T,
  or: ['Oʻzingiz bogʻlansangiz ham boʻladi', 'Можно связаться и самим', 'Or contact us yourself'] as T,
}
