import type { T } from '~/lib/i18n'
export const intro = { title: ['Dasturni ichidan koʻring', 'Посмотрите программу изнутри', 'See the program from the inside'] as T, lead: ['Video va rasmlar JohaPOS dasturining oʻzidan olingan, namunaviy restoranda.', 'Видео и снимки сделаны в самой программе JohaPOS, в демонстрационном ресторане.', 'The films and screens were taken in JohaPOS itself, in a sample restaurant.'] as T }
export const films: { id: 'order' | 'close' | 'reports' | 'colours'; phone: boolean; title: T; text: T }[] = [
  { id: 'order', phone: true, title: ['Ofitsiant buyurtma oladi', 'Официант принимает заказ', 'A waiter takes an order'], text: ['Qavat, joy, taomlar va oshxonaga yuborish. Hammasi bitta telefonda.', 'Этаж, место, блюда и отправка на кухню. Всё в одном телефоне.', 'Floor, place, dishes, off to the kitchen. All on one phone.'] },
  { id: 'close', phone: false, title: ['Kassir hisobni yopadi', 'Кассир закрывает счёт', 'A cashier closes a bill'], text: ['Toʻlov turi naqd puldan Click ga oʻzgaradi, hisob yopiladi va joy boʻshaydi.', 'Оплата меняется с наличных на Click, счёт закрывается, место свободно.', 'Payment changes from cash to Click, the bill closes and the place is free.'] },
  { id: 'reports', phone: false, title: ['Egasi kunni koʻradi', 'Владелец смотрит итоги', 'The owner looks at the day'], text: ['Hisobotlar, taomlar savdosi, ishchilar va ombor qoldigʻi.', 'Отчёты, продажи блюд, сотрудники и остатки на складе.', 'Reports, sales by dish, people and what is in stock.'] },
  { id: 'colours', phone: false, title: ['Chek va ranglar sozlanadi', 'Настройка чека и цветов', 'Receipt and colours'], text: ['Chek koʻrinishi yonida darhol chiqadi, dastur rangi bir bosishda almashadi.', 'Вид чека сразу показан рядом, цвет программы меняется одним нажатием.', 'The receipt shows beside its settings, and the colours change in one touch.'] },
]
export const films2 = { choose: ['Lavhani tanlang', 'Выберите ролик', 'Choose a film'] as T, play: ['Videoni boshlash', 'Включить видео', 'Play'] as T, pause: ['Toʻxtatib turish', 'Пауза', 'Pause'] as T }
export const gallery = { title: ['Ekranlar', 'Экраны', 'Screens'] as T, lead: ['Bosing, kattaroq ochiladi.', 'Нажмите, чтобы открыть крупнее.', 'Touch one to see it larger.'] as T, open: ['Kattaroq ochish', 'Открыть крупнее', 'Open larger'] as T }
export const shots: { id: string; phone?: boolean; title: T }[] = [
  { id: 'people', title: ['Kirish: ishchilar roʻyxati', 'Вход: список сотрудников', 'Sign-in: who is working'] },
  { id: 'orders', title: ['Ochiq hisoblar', 'Открытые счета', 'Open bills'] },
  { id: 'phone-home', phone: true, title: ['Telefon: qavatlar', 'Телефон: этажи', 'Phone: floors'] },
  { id: 'phone-places', phone: true, title: ['Telefon: joylar', 'Телефон: места', 'Phone: places'] },
  { id: 'phone-dishes', phone: true, title: ['Telefon: taomlar', 'Телефон: блюда', 'Phone: dishes'] },
  { id: 'phone-bill', phone: true, title: ['Telefon: hisob', 'Телефон: счёт', 'Phone: the bill'] },
  { id: 'places', title: ['Zaldagi joylar', 'Места в зале', 'Places in the hall'] },
  { id: 'order', title: ['Buyurtma sahifasi', 'Страница заказа', 'An order'] },
  { id: 'reports', title: ['Hisobotlar', 'Отчёты', 'Reports'] },
  { id: 'report-dishes', title: ['Taomlar savdosi', 'Продажи блюд', 'Sales by dish'] },
  { id: 'dishes', title: ['Menyu', 'Меню', 'The menu'] },
  { id: 'recipes', title: ['Retsept va tannarx', 'Рецепт и себестоимость', 'Recipe and cost'] },
  { id: 'stock', title: ['Ombor qoldigʻi', 'Остатки на складе', 'What is in stock'] },
  { id: 'workers', title: ['Ishchilar', 'Сотрудники', 'People'] },
  { id: 'debts', title: ['Ishchi qarzi', 'Долги сотрудников', 'Staff debts'] },
  { id: 'receipt', title: ['Chek sozlamasi', 'Настройка чека', 'Receipt settings'] },
  { id: 'colours', title: ['Ranglar', 'Цвета', 'Colours'] },
  { id: 'backup', title: ['Zaxira nusxa', 'Резервная копия', 'Backup'] },
]
