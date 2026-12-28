import type { T } from '~/lib/i18n'

export interface Group { id: string; title: T; lead: T; shot: string; phone?: string; points: [T, T][] }
export const intro = {
  title: ['Restoranda nima boʻlsa, hammasi shu yerda', 'Всё, что происходит в ресторане, в одном месте', 'Everything that happens in a restaurant, in one place'] as T,
  lead: ['Quyidagi har bir boʻlim dasturda bor va ishlaydi. Ekranlar namunaviy restorandan olingan.', 'Каждый раздел ниже уже есть в программе и работает. Экраны сняты в демонстрационном ресторане.', 'Every section below is in the program and works. The screens come from a sample restaurant.'] as T,
}
export const groups: Group[] = [
  {
    id: 'zal', title: ['Zal va buyurtma', 'Зал и заказы', 'Hall and orders'], shot: 'places', phone: 'phone-bill',
    lead: ['Stol, tapchan, divan, kabina va VIP xonalar qavatlar boʻyicha.', 'Столы, тапчаны, диваны, кабины и VIP-залы по этажам.', 'Tables, tapchans, sofas, cabins and VIP rooms, floor by floor.'],
    points: [
      [['Joylar holati', 'Состояние мест', 'State of places'], ['Band joyda ofitsiant, ochilgan vaqt va summa koʻrinadi', 'На занятом месте видны официант, время открытия и сумма', 'A busy place shows its waiter, the time it was opened and the sum']],
      [['Miqdor yoki summa', 'Количество или сумма', 'Amount or money'], ['Birini yozsangiz, ikkinchisi oʻzi hisoblanadi', 'Введите одно, второе посчитается само', 'Type one and the other works itself out']],
      [['Hisobni boʻlish', 'Разделение счёта', 'Splitting a bill'], ['Boʻlish, birlashtirish, boshqa joyga koʻchirish, boshqa ofitsiantga topshirish', 'Разделить, объединить, перенести на другое место, передать другому официанту', 'Split, merge, move to another place or hand to another waiter']],
      [['Oshpazga izoh', 'Комментарий повару', 'Note to the cook'], ['«Piyozsiz», «avval choy» kabi izohlar chekda chiqadi', '«Без лука», «сначала чай» печатаются на чеке', '“No onion” or “tea first” is printed on the ticket']],
      [['Bron, olib ketish, yetkazish', 'Бронь, с собой, доставка', 'Bookings, takeaway, delivery'], ['Hudud narxi, kuryer va uning oʻz ekrani bilan', 'С ценой по зонам, курьером и его собственным экраном', 'With prices by zone, couriers and a screen of their own']],
    ],
  },
  {
    id: 'kassa', title: ['Kassa va chek', 'Касса и чек', 'Till and receipt'], shot: 'receipt',
    lead: ['Chek koʻrinishini oʻzingiz belgilaysiz va yonida darhol koʻrasiz.', 'Вид чека настраиваете сами и сразу видите рядом.', 'You decide how the receipt looks and see it at once.'],
    points: [
      [['Bir bosishda yopish', 'Закрытие одним нажатием', 'Closing in one touch'], ['Hisob yopiladi, chek chiqadi, joy boʻshaydi', 'Счёт закрыт, чек напечатан, место свободно', 'The bill closes, the receipt prints, the place is free']],
      [['24 xil toʻlov turi', '24 вида оплаты', '24 kinds of payment'], ['Bitta hisobda bir nechtasi birga boʻlishi mumkin, qarzga ham', 'В одном счёте можно совместить несколько, в том числе в долг', 'Several can share one bill, credit included']],
      [['Logotip va reklama', 'Логотип и реклама', 'Logo and advertising'], ['Istalgancha matn yoki rasm, chekning istalgan joyida', 'Сколько угодно текста и картинок в любом месте чека', 'Any number of texts or pictures anywhere on the receipt']],
      [['Chegirma va xizmat haqi', 'Скидки и обслуживание', 'Discounts and service'], ['Xizmat foizi har bir qavat uchun alohida', 'Процент обслуживания свой для каждого этажа', 'A service percentage of its own for each floor']],
      [['Smena', 'Смена', 'Shifts'], ['Kun oxirida pul sanaladi, farq va sababi yozib qoʻyiladi', 'В конце дня деньги пересчитываются, разница и причина записываются', 'Money is counted at the end of the day; any difference is written down with its reason']],
    ],
  },
  {
    id: 'menyu', title: ['Menyu va oshxona', 'Меню и кухня', 'Menu and kitchen'], shot: 'dishes',
    lead: ['Taom kartalari ofitsiant qanday koʻrsa, sizda ham shunday.', 'Карточки блюд у вас такие же, какими их видит официант.', 'You see dish cards just as the waiter does.'],
    points: [
      [['Oʻz printeri', 'Свой принтер', 'A printer of its own'], ['Har bir taom turi uchun alohida printer tanlanadi', 'Для каждого вида блюд выбирается отдельный принтер', 'Choose a separate printer for each type of dish']],
      [['Stop va qoldiq', 'Стоп и остаток', 'Stop and what is left'], ['Tugagan taom sotuvdan chiqadi, nechta qolgani kartada turadi', 'Закончившееся снимается с продажи, остаток виден на карточке', 'What has run out leaves the menu; the card shows how many are left']],
      [['Aksiyalar', 'Акции', 'Offers'], ['Kun va soat boʻyicha chegirma, kombo toʻplamlar', 'Скидки по дням и часам, комбо-наборы', 'Discounts by day and hour, combo sets']],
      [['Excel', 'Excel', 'Excel'], ['Tayyor menyuni fayldan bir martada kiritish', 'Готовое меню загружается из файла за один раз', 'Load a ready menu from a file in one go']],
      [['Tartib', 'Порядок', 'Order'], ['Taomni ushlab kerakli joyga surasiz, hamma qurilmada shunday chiqadi', 'Перетащите блюдо на нужное место, и так будет на всех устройствах', 'Drag a dish into place and every device follows']],
    ],
  },
  {
    id: 'ombor', title: ['Ombor va retsept', 'Склад и рецепты', 'Stock and recipes'], shot: 'stock',
    lead: ['Osh sotilsa, guruch va goʻsht ombordan oʻzi ayriladi.', 'Продали плов, и рис с мясом сами списались со склада.', 'Sell a plov and the rice and meat leave the stock by themselves.'],
    points: [
      [['Tannarx', 'Себестоимость', 'Cost'], ['Retsept kiritilsa, har bir taomning tannarxi va foydasi chiqadi', 'Введите рецепт и увидите себестоимость и прибыль каждого блюда', 'Enter a recipe and see what each dish costs and earns']],
      [['Kirim va sanoq', 'Приход и инвентаризация', 'Receiving and counting'], ['Kelgan mahsulot, sanoq, hisobdan chiqarish, omborlar orasida koʻchirish', 'Приход, инвентаризация, списание, перемещение между складами', 'Deliveries, stock counts, write-offs and transfers between stores']],
      [['Kam qoldi', 'Заканчивается', 'Running low'], ['Dastur nima va qancha olish kerakligini taklif qiladi', 'Программа подскажет, что и сколько закупить', 'The program suggests what to buy and how much']],
      [['Yetkazib beruvchilar', 'Поставщики', 'Suppliers'], ['Kimga qancha qarzingiz borligi doim koʻrinadi', 'Всегда видно, кому и сколько вы должны', 'You always see whom you owe and how much']],
    ],
  },
  {
    id: 'ishchilar', title: ['Ishchilar va ish haqi', 'Сотрудники и зарплата', 'People and wages'], shot: 'debts',
    lead: ['Oshpazdan kuryergacha hamma bitta roʻyxatda.', 'Все в одном списке, от повара до курьера.', 'Everyone on one list, from cook to courier.'],
    points: [
      [['Huquqlar', 'Права', 'Rights'], ['Har kim 4 raqamli PIN bilan kiradi va faqat ruxsat berilganini qiladi', 'Каждый входит по PIN из 4 цифр и делает только разрешённое', 'Everyone signs in with a 4-digit PIN and does only what is allowed']],
      [['Istalgan ish haqi', 'Любая зарплата', 'Any kind of pay'], ['Kunlik, haftalik, oylik, soatlik, har hisob uchun yoki foiz', 'За день, неделю, месяц, час, за счёт или процент', 'By day, week, month, hour, bill or percentage']],
      [['Ishchi qarzi', 'Долги', 'Debts'], ['Olingan avans ish haqidan oʻzi ushlab qolinadi', 'Взятый аванс сам удерживается из зарплаты', 'An advance is held back from wages by itself']],
      [['Xarajatga yoziladi', 'Попадает в расходы', 'Goes into the books'], ['Berilgan pul shu zahoti xarajatlarda, ishchining nomi bilan', 'Выданные деньги сразу в расходах с именем сотрудника', 'Money paid out is an expense at once, under the person’s name']],
    ],
  },
  {
    id: 'hisobot', title: ['Hisobotlar', 'Отчёты', 'Reports'], shot: 'reports',
    lead: ['Bugun qancha tushdi, qancha ketdi va sizga qancha qoldi.', 'Сколько пришло сегодня, сколько ушло и сколько осталось вам.', 'What came in today, what went out and what is left for you.'],
    points: [
      [['20 dan ortiq hisobot', 'Более 20 отчётов', 'More than 20 reports'], ['Taomlar, stollar, ofitsiantlar, toʻlov turlari, soat va hafta kunlari boʻyicha', 'По блюдам, столам, официантам, видам оплаты, часам и дням недели', 'By dish, table, waiter, kind of payment, hour and weekday']],
      [['Istalgan davr', 'Любой период', 'Any period'], ['Bir kun, hafta, oy yoki oʻzingiz tanlagan oraliq', 'День, неделя, месяц или свой промежуток', 'A day, a week, a month or a range of your own']],
      [['Fayl qilib saqlash', 'Сохранение в файл', 'Saving to a file'], ['Excel, CSV yoki PDF, hammasi bitta kitobda ham', 'Excel, CSV или PDF, можно всё в одной книге', 'Excel, CSV or PDF, or everything in one workbook']],
      [['Buxgalteriya', 'Бухгалтерия', 'Accounting'], ['Foyda va zarar, pul oqimi, ikki yoqlama yozuv', 'Прибыль и убыток, движение денег, двойная запись', 'Profit and loss, cash flow, double entry']],
    ],
  },
  {
    id: 'himoya', title: ['Maʼlumotlar himoyasi', 'Защита данных', 'Keeping data safe'], shot: 'backup',
    lead: ['Maʼlumotlaringiz sizning kompyuteringizda. Nusxasi ham sizda.', 'Данные на вашем компьютере. И копия тоже у вас.', 'Your data is on your computer. So is its copy.'],
    points: [
      [['Kunlik nusxa', 'Ежедневная копия', 'Daily copy'], ['Dastur har kuni nusxa oladi va uni tiklab koʻrib tekshiradi', 'Программа каждый день делает копию и проверяет её восстановлением', 'The program makes a copy every day and checks it by restoring it']],
      [['Bir tugma bilan tiklash', 'Восстановление одной кнопкой', 'Restore with one button'], ['Tiklashdan oldin nusxaning ichini koʻrsatadi', 'Перед восстановлением покажет, что внутри копии', 'It shows what is inside a copy before restoring']],
      [['Tarix', 'Журнал', 'The log'], ['Bekor qilish, chegirma va oʻchirish kim tomonidan qilingani saqlanadi', 'Сохраняется, кто отменил, дал скидку или удалил', 'Who cancelled, discounted or deleted is kept']],
      [['Aloqa uzilsa', 'Если связь прервалась', 'If the connection drops'], ['Yozilayotgan buyurtma telefonda saqlanadi va keyin bir marta ketadi', 'Заказ сохранится в телефоне и потом уйдёт ровно один раз', 'An order being typed is kept on the phone and later sent exactly once']],
    ],
  },
  {
    id: 'moslash', title: ['Oʻzingizga moslash', 'Настройка под себя', 'Making it yours'], shot: 'colours',
    lead: ['Rangini ham, kartalar oʻlchamini ham oʻzingiz tanlaysiz.', 'И цвета, и размер карточек выбираете вы.', 'You choose the colours and the size of the cards.'],
    points: [
      [['Ranglar', 'Цвета', 'Colours'], ['Toʻqqizta tayyor toʻplam yoki har bir rang alohida', 'Девять готовых наборов или каждый цвет отдельно', 'Nine ready sets, or every colour on its own']],
      [['4 til', '4 языка', '4 languages'], ['Oʻzbek lotin va kirill, rus, ingliz', 'Узбекский латиницей и кириллицей, русский, английский', 'Uzbek in Latin and Cyrillic, Russian, English']],
      [['Ekran oʻlchami', 'Размер экрана', 'Size of the screen'], ['Har bir ishchi yozuvlarni oʻziga qulay qiladi', 'Каждый сотрудник настраивает размер текста под себя', 'Each person sets the text size that suits them']],
      [['Qachon nima chiqadi', 'Что и когда печатать', 'What prints when'], ['Qaysi ishda qaysi chek chiqishini belgilaysiz', 'Вы решаете, какой чек в каком случае печатать', 'You decide which paper comes out for what']],
    ],
  },
]
