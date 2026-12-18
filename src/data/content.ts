import { asset } from "../utils/asset";

export const links = {
  telegram: "https://t.me/kondrata_99",
  channel: "https://t.me/kohair777",
  instagram: "https://www.instagram.com/kohairr",
  vk: "https://vk.ru/kohair",
  dikidi: "https://dikidi.net/1884982",
};

/** Данные Telegram-канала — используются в секции ленты постов.
 * Имя и аватар перезаписываются из реальных данных при live-загрузке. */
export const channelInfo = {
  name: "Мастер по волосам - Кондратьева Александра",
  handle: "@kohair777",
  avatar: asset("/images/alexandra.jpg"),
};

export const navItems = [
  { label: "Обо мне", href: "#about" },
  { label: "Услуги", href: "#services" },
  { label: "Прайс", href: "#price" },
  { label: "Работы", href: "#works" },
  { label: "Блог", href: "#telegram" },
  { label: "Вопросы", href: "#faq" },
  { label: "Контакты", href: "#contacts" },
];

export const marqueeWords = [
  "Air Touch",
  "Балаяж",
  "Шатуш",
  "Тотал блонд",
  "Стрижки",
  "Тонирование",
  "Контуринг",
  "Уход и блеск",
  "Выход из чёрного",
];

export interface Service {
  num: string;
  title: string;
  desc: string;
  task: string;
  price: string;
  img: string;
  featured?: boolean;
}

export const services: Service[] = [
  {
    num: "01",
    title: "Сложное окрашивание",
    task: "Задача: перемены без ежемесячной коррекции",
    desc: "Air Touch, шатуш, балаяж, мелирование — мягкая растяжка цвета без резких границ. Отрастает незаметно, выглядит «дорого» 24/7.",
    price: "от 10 000 ₽",
    img: asset("/images/work-airtouch.jpg"),
    featured: true,
  },
  {
    num: "02",
    title: "Однотонное окрашивание и тонирование",
    task: "Задача: ухоженный «дорогой» вид каждый день",
    desc: "«Один тон — новая роскошь». Зеркальный блеск, плотный благородный цвет без рыжины и желтизны.",
    price: "от 4 000 ₽",
    img: asset("/images/work-toning.jpg"),
  },
  {
    num: "03",
    title: "Тотал блонд",
    task: "Задача: ровный блонд по длине без «полос»",
    desc: "Осветление + тонирование по грамотному графику: ровный корень без полос и длинные живые волосы.",
    price: "от 7 000 ₽",
    img: asset("/images/work-blond.jpg"),
  },
  {
    num: "04",
    title: "Стрижки любой сложности",
    task: "Задача: объём и форма без утренних мучений",
    desc: "Женские, мужские и детские. Стрижка в слоях — объём и движение без сложной укладки.",
    price: "от 1 000 ₽",
    img: asset("/images/work-layers.jpg"),
  },
  {
    num: "05",
    title: "Уходовые процедуры",
    task: "Задача: вернуть блеск и плотность волосам",
    desc: "Профессиональная диагностика волос и подбор ухода: плотность, блеск и послушность между окрашиваниями.",
    price: "индивидуально",
    img: asset("/images/silk.jpg"),
  },
  {
    num: "06",
    title: "Прикорневой объём Волюмакс",
    task: "Задача: объём у корней без гофре и фена",
    desc: "Флисинг-техника: мягкий естественный объём у корней на 2–3 месяца. Без заломов и эффекта гофре.",
    price: "запись в ЛС",
    img: asset("/images/hero.jpg"),
  },
];

export interface PriceRow {
  label: string;
  price: string;
}

export interface PriceGroup {
  title: string;
  note?: string;
  rows: PriceRow[];
  featured?: boolean;
}

export const priceGroups: PriceGroup[] = [
  {
    title: "Сложное окрашивание",
    featured: true,
    note: "Балаяж / Шатуш / Air Touch / Мелирование — тонирование + осветление в технике. Коррекция для волос до плеч или осветление корней до 10 см в отрастающей технике.",
    rows: [
      { label: "Средние", price: "10 000 ₽" },
      { label: "Длинные", price: "12 000 ₽" },
      { label: "Очень длинные", price: "13 000–15 000 ₽" },
    ],
  },
  {
    title: "Однотонное окрашивание",
    rows: [
      { label: "Корни", price: "4 000 ₽" },
      { label: "Короткие", price: "4 500 ₽" },
      { label: "Средние", price: "5 000 ₽" },
      { label: "Длинные", price: "6 000–8 000 ₽" },
    ],
  },
  {
    title: "Тотал блонд",
    note: "Осветление + тонирование. Требует ежемесячной коррекции корней — так блонд остаётся длинным и живым.",
    rows: [
      { label: "Корни (до 3 см)", price: "7 000 ₽" },
      { label: "Короткие (до 15 см)", price: "8 500 ₽" },
      { label: "Средние (до плеч)", price: "9 000 ₽" },
      { label: "Длинные (ниже плеч)", price: "от 10 000 ₽" },
    ],
  },
  {
    title: "Тонирование",
    rows: [
      { label: "Короткие", price: "4 000 ₽" },
      { label: "Средние", price: "5 000 ₽" },
      { label: "Длинные", price: "6 000–7 000 ₽" },
    ],
  },
  {
    title: "Стрижки любой сложности",
    rows: [
      { label: "Мужская", price: "1 000 ₽" },
      { label: "Женская", price: "1 300 ₽" },
      { label: "Короткая", price: "1 500 ₽" },
      { label: "Каре (длина до и ниже плеч)", price: "1 500 ₽" },
      { label: "Длинные", price: "1 700 ₽" },
    ],
  },
  {
    title: "Контуринг и седина",
    note: "Яркое окружение с осветлением — стоимость зависит от сложности и длины волос.",
    rows: [
      { label: "Контуринг", price: "6 000–15 000 ₽" },
      { label: "Окрашивание седины", price: "от 6 000 ₽" },
    ],
  },
];

export const airTouchReasons = [
  {
    num: "01",
    title: "Индивидуальный подход",
    text: "Я не крашу «по картинке». Создаю оттенок и баланс цвета именно под вас: стиль, образ жизни, тип лица и внешность в целом.",
  },
  {
    num: "02",
    title: "Свобода от салона",
    text: "Корни отрастают незаметно. Коррекция раз в 3–4 месяца при ~70% блонда и раз в 5–6 месяцев при ~50%. Экономия времени важна, не так ли?",
  },
  {
    num: "03",
    title: "Эффект «дорогих» волос",
    text: "Мягкая растяжка цвета, живой блеск и визуальный объём. Выглядит так, будто вы на курорте, а не в сибирских реалиях.",
  },
];

export interface Work {
  img: string;
  tag: string;
  title: string;
  desc: string;
}

export const works: Work[] = [
  {
    img: asset("/images/work-airtouch.jpg"),
    tag: "Air Touch",
    title: "Мягкая растяжка цвета",
    desc: "Никаких резких границ — живой блеск и визуальный объём.",
  },
  {
    img: asset("/images/work-blond.jpg"),
    tag: "Тотал блонд",
    title: "Ровный корень без полос",
    desc: "Грамотный график коррекции + домашний уход = длинный живой блонд.",
  },
  {
    img: asset("/images/work-layers.jpg"),
    tag: "Стрижка в слоях",
    title: "Объём без усилий",
    desc: "Слои приподнимают волосы у корней даже без укладки.",
  },
  {
    img: asset("/images/work-toning.jpg"),
    tag: "Тонирование",
    title: "Один тон — новая роскошь",
    desc: "Закрытая кутикула, зеркальный блеск, плотный цвет.",
  },
  {
    img: asset("/images/work-creative.jpg"),
    tag: "Креатив",
    title: "Сине-фиолетовая фантазия",
    desc: "Air Touch + стойкое тонирование по запросу «чтобы не смылось».",
  },
];

export const education = [
  { place: "HAIRTRIP · Анастасия", what: "База колористики и стрижек с нуля" },
  { place: "HAIRTRIP · Анастасия", what: "Повышение по укладкам" },
  { place: "Барбершоп MARSHAL", what: "Стрижки" },
  { place: "Diogo Migliorini", what: "Мастер-класс по бразильскому блонду" },
  { place: "Matrix · Мария Олбут", what: "«Крась с умом, твори безумно» — сложные случаи в колористике" },
  { place: "Анжелика Гришена", what: "Семинар по косметической химии" },
  { place: "Надежда Жданова", what: "Intensive 2.0: Air Touch Original + математика цвета Кулешовой" },
];

export const experience = [
  { place: "Детские парикмахерские ×2", what: "Терпение, скорость и аккуратность" },
  { place: "Салон красоты Golova", what: "Отработка визуала и техники" },
  { place: "Салон красоты EFIMOVSTUDIO", what: "Работа с требовательной аудиторией" },
  { place: "Семейная «Расчёска»", what: "Клиенты всех возрастов и запросов" },
  { place: "Сегодня — KOHAIRR Studio", what: "Самостоятельный мастер с фокусом на долговечный результат" },
];

export const address = {
  city: "Новосибирск",
  street: "пр. Комсомольский, 24",
  metro: "5 минут от м. Площадь Ленина",
};

/** Месяц последнего пересмотра цен — показывается в прайсе как честная дата актуальности */
export const priceUpdated = "апрель 2026";
