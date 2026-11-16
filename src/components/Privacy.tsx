import { ArrowLeft, Mail, MapPin, ShieldCheck } from "lucide-react";
import { address, links } from "../data/content";

const sections = [
  {
    title: "Какие данные обрабатываются",
    text: "Сайт не собирает персональные данные: форма не отправляет ничего на сервер — выбранная тема и текст сообщения формируются в вашем браузере и открываются напрямую в Telegram. Обработка данных начинается только если вы сами пишете в Telegram или записываетесь в Dikidi — и ограничивается тем, чем вы добровольно делитесь (имя, фото волос, история окрашиваний).",
  },
  {
    title: "Цель обработки",
    text: "Ответ на ваше сообщение: подбор услуги, предварительный расчёт и запись в студию. Обработка ограничена перепиской в мессенджере — без анкет, трекеров и потоковых уведомлений.",
  },
  {
    title: "Правовое основание и согласие",
    text: "Обработка ведётся по инициативе клиента в рамках переписки (ст. 6 ч. 1 п. 5 152-ФЗ — как действия по запросу субъекта). Вы сами решаете, что сообщить, и можете в любой момент попросить удалить переписку.",
  },
  {
    title: "Передача и хранение",
    text: "На сайте нет базы заявок: данные формы не проходят через сервер и не хранятся. Сайт не использует cookies, рекламные трекеры, счётчики посещаемости и внешние Telegram-виджеты. Блог получает только публичный текст и изображения канала из отдельного Cloudflare feed; содержимое формы туда не передаётся. Как и любой веб-сервер, Cloudflare технически получает IP-адрес и заголовки запроса, но они не используются для аналитики или профилирования. Переписка идёт по правилам Telegram, запись — через Dikidi. Данные не продаются и не публикуются.",
  },
  {
    title: "Сроки и защита",
    text: "Данные хранятся только в течение срока, необходимого для консультации, записи и связанной переписки. Принимаются разумные меры для защиты от несанкционированного доступа.",
  },
  {
    title: "Права клиента",
    text: "Клиент может попросить удалить переписку и любые переданные данные, а также уточнить, какая информация о нём сохранена. Достаточно одного сообщения в Telegram.",
  },
];

export function Privacy() {
  return (
    <section className="section-space relative min-h-screen overflow-hidden bg-black">
      <div className="void-glow absolute inset-0" />
      <div className="page-shell relative">
        <a
          href="#/"
          className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/70 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink/25 hover:bg-white"
        >
          <ArrowLeft size={14} strokeWidth={2.2} />
          На главную
        </a>

        <div className="mt-12 max-w-3xl">
          <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-smoke">
            <ShieldCheck size={14} className="text-accent" />
            Документы студии
          </p>
          <h1 className="font-serif text-[clamp(2.7rem,11vw,5.25rem)] font-light italic leading-[0.95] tracking-[-0.035em] text-silver">
            Политика конфиденциальности
          </h1>
          <p className="mt-6 max-w-2xl text-[14px] leading-relaxed text-smoke">
            Индивидуальный мастер Александра Кондратьева, Kohairr Studio,
            {address.city}, {address.street}. Документ описывает, как обращаются данные,
            которыми вы делитесь при консультации и записи: сайт сам по себе
            персональные данные не собирает.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-3xl border border-line bg-white/70 p-6 backdrop-blur-sm sm:p-8"
            >
              <h2 className="font-serif text-[1.35rem] font-medium leading-tight text-silver">
                {section.title}
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-smoke">{section.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-accent/25 bg-accent/[0.06] p-6 sm:p-8">
          <h2 className="font-serif text-[1.35rem] font-medium leading-tight text-silver">
            Как отозвать согласие
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-smoke">
            Направьте запрос на отзыв согласия или удаление данных в Telegram
            <a href={links.telegram} target="_blank" rel="noreferrer" className="mx-1 font-semibold text-accent-deep hover:underline">
              @kondrata_99
            </a>
            или устно при личном визите по адресу студии.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-[12px] font-semibold text-mist">
            <span className="flex items-center gap-2.5">
              <Mail size={14} className="text-accent" />
              Telegram: @kondrata_99
            </span>
            <span className="flex items-center gap-2.5">
              <MapPin size={14} className="text-accent" />
              {address.city}, {address.street}
            </span>
          </div>
        </div>

        <p className="mt-8 text-[11px] leading-relaxed text-ash">
          Дата публикации: 10 апреля 2026 года. Документ может уточняться при изменении порядка
          обработки заявок; актуальная версия размещается на этой странице.
        </p>
      </div>
    </section>
  );
}
