import { useState, type FormEvent } from "react";
import { ArrowUpRight, CalendarCheck, MapPin, MessageCircle, Send, Sparkles } from "lucide-react";
import { address, links } from "../data/content";
import { InstagramIcon } from "./icons";
import { Reveal } from "./Reveal";
import { asset } from "../utils/asset";

const steps = [
  {
    num: "01",
    title: "Напишите «Хочу перемен»",
    text: "Одно слово в личные сообщения — и мы начнём разговор о вашем будущем образе.",
  },
  {
    num: "02",
    title: "Пришлите фото волос",
    text: "При дневном свете, без фильтров. По снимку оценю состояние, историю окрашиваний и честно скажу, что реально.",
  },
  {
    num: "03",
    title: "Запишем на удобное время",
    text: "Студия в центре — пять минут от метро. Чистые сухие волосы, остальное — моя работа.",
  },
];

const socials = [
  { label: "Telegram", handle: "@kondrata_99", href: links.telegram, icon: Send },
  { label: "Онлайн-запись", handle: "Dikidi · 24/7", href: links.dikidi, icon: CalendarCheck },
  { label: "Instagram", handle: "@kohairr", href: links.instagram, icon: InstagramIcon },
  { label: "Telegram-канал", handle: "kohair777", href: links.channel, icon: MessageCircle },
];

export function QuoteBand() {
  return (
    <section className="section-space relative overflow-hidden border-t border-line bg-void">
      <div className="page-shell max-w-[1200px] text-center">
        <Reveal>
          <p className="mb-7 flex items-center justify-center gap-4 text-[10px] font-bold uppercase tracking-[0.34em] text-ash">
            <Sparkles size={13} className="text-smoke" />
            философия студии
            <Sparkles size={13} className="text-smoke" />
          </p>
          <h2 className="font-serif text-[clamp(2.4rem,12vw,4rem)] font-light uppercase leading-[1.04] text-silver sm:text-6xl lg:text-7xl">
            Красота — это тоже
            <br />
            <span className="italic normal-case text-mist">забота о себе</span>
          </h2>
          <p className="mx-auto mt-9 max-w-xl text-[15px] leading-relaxed text-smoke">
            Не обязательно ждать особенного повода, чтобы нравиться себе в зеркале.
            Иногда достаточно одной правильной перемены.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function CTA() {
  const [service, setService] = useState("Нужна консультация");
  const [details, setDetails] = useState("");

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      "Здравствуйте! Хочу обсудить образ.",
      `Интересует: ${service}`,
      details.trim() ? `Пожелания: ${details.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${links.telegram}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-hidden border-t border-line bg-black">
      <img
        src={asset("/images/silk.jpg")}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-multiply"
      />
      <div className="void-glow absolute inset-0" />

      <div className="page-shell relative py-20 sm:py-24 lg:py-32">
        <Reveal className="text-center">
          <p className="mb-8 text-[10px] font-bold uppercase tracking-[0.34em] text-smoke">
            для новых клиентов Kohairr Studio
          </p>
          <h2 className="font-serif text-[clamp(3rem,14vw,5.5rem)] font-light leading-[0.9] tracking-[-0.035em] text-silver sm:text-[10vw] lg:text-[clamp(5.5rem,7.5vw,7.5rem)]">
            <span className="block">Обсудим ваш</span>
            <span className="block italic text-mist">новый образ</span>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-[15px] leading-relaxed text-smoke">
            Приглашаю познакомиться со студией и обсудить пожелания. Образ начинается
            с разговора, а не с кресла — напишите, и разберём всё лично.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.1} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-line bg-white/70 p-6 backdrop-blur-sm transition-all duration-500 hover:border-ink/20 hover:bg-white/85 sm:p-8 md:p-10">
                <span className="font-display text-[11px] uppercase tracking-[0.3em] text-ash">{s.num}</span>
                <h3 className="mt-5 font-serif text-[1.6rem] font-medium leading-tight text-silver">{s.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-smoke">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14} className="mt-12 sm:mt-16">
          <div className="grid overflow-hidden rounded-3xl border border-line bg-white/75 backdrop-blur-md lg:grid-cols-[0.8fr_1.2fr]">
            <div className="flex flex-col justify-between border-b border-line p-5 sm:p-10 lg:border-b-0 lg:border-r">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-smoke">
                  Персональная консультация
                </p>
                <h3 className="mt-5 font-serif text-[1.7rem] font-light leading-tight text-silver sm:text-4xl">
                  Напишите пару слов — отвечу лично
                </h3>
                <p className="mt-5 max-w-md text-[13.5px] leading-relaxed text-smoke">
                  Никаких анкет и тестов: короткое сообщение — и дальше обсудим всё напрямую
                  в Telegram. Пришлите фото волос при дневном свете, уточню историю окрашиваний
                  и предложу решение именно под вас.
                </p>
              </div>
              <p className="mt-10 text-[12px] leading-relaxed text-ash">
                Сообщение формируется прямо в браузере и сразу открывается в Telegram — сайт ничего не собирает и не хранит.
              </p>
            </div>

            <form onSubmit={submitRequest} className="grid min-w-0 gap-5 p-5 sm:grid-cols-2 sm:p-10">
              <label className="block sm:col-span-2">
                <span className="mb-2.5 block text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">
                  Что вас интересует?
                </span>
                <select
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  className="h-14 w-full rounded-xl border border-line bg-white px-4 text-[14px] text-silver outline-none transition-colors focus:border-accent/70"
                >
                  <option>Нужна консультация</option>
                  <option>Сложное окрашивание</option>
                  <option>Однотонное окрашивание</option>
                  <option>Тотал блонд</option>
                  <option>Тонирование</option>
                  <option>Стрижка</option>
                  <option>Уходовая процедура</option>
                  <option>Прикорневой объём (Волюмакс)</option>
                </select>
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-2.5 block text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">
                  Пара слов о задаче
                </span>
                <textarea
                  value={details}
                  onChange={(event) => setDetails(event.target.value)}
                  placeholder="Например: выйти из тёмного, убрать желтизну, добавить объём..."
                  rows={4}
                  className="w-full resize-none rounded-xl border border-line bg-white px-4 py-4 text-[14px] leading-relaxed text-silver outline-none transition-colors placeholder:text-ash focus:border-accent/70"
                />
              </label>

              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-[12px] leading-relaxed text-ash">
                  Итоговая услуга, стоимость и результат подтверждаются после личной диагностики.
                </p>
                <button type="submit" className="btn-light w-full justify-center px-5 py-4 sm:w-auto sm:px-7">
                  Написать в Telegram
                  <Send size={14} strokeWidth={2.2} />
                </button>
              </div>
            </form>
          </div>
        </Reveal>

        <div id="contacts">
        <Reveal delay={0.15} className="mt-12">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 items-center justify-between rounded-2xl border border-line bg-white/70 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:border-ink hover:bg-ink sm:px-6 sm:py-5"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-silver transition-colors duration-300 group-hover:border-cream/40 group-hover:text-cream">
                    <s.icon size={17} strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="text-[13px] font-bold text-silver transition-colors duration-300 group-hover:text-cream">
                      {s.label}
                    </p>
                    <p className="truncate text-[12px] text-smoke transition-colors duration-300 group-hover:text-cream/60">
                      {s.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
                  className="text-ash transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream"
                />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:flex-wrap sm:gap-x-8">
          <span className="flex items-center gap-2.5 text-[12px] font-semibold text-mist">
            <MapPin size={14} className="text-smoke" />
            {address.city}, {address.street}
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-ash sm:block" />
          <span className="text-[12px] font-semibold text-mist">{address.metro}</span>
          <span className="hidden h-1 w-1 rounded-full bg-ash sm:block" />
          <span className="text-[12px] italic text-ash">приходите на чистые сухие волосы</span>
        </Reveal>

        {/* Интерактивная карта Яндекса */}
        <Reveal delay={0.25} className="mt-10 md:mt-14">
          <a
            href="https://2gis.ru/novosibirsk/search/%D0%9A%D0%BE%D0%BC%D1%81%D0%BE%D0%BC%D0%BE%D0%BB%D1%8C%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%2024"
            target="_blank"
            rel="noreferrer"
            className="group relative block overflow-hidden rounded-3xl border border-line bg-white/70 shadow-[0_30px_70px_-40px_rgba(33,31,26,0.35)] backdrop-blur-sm transition-all duration-300 hover:border-ink/25"
            aria-label="Открыть студию в 2ГИС"
          >
            {/* статичная карта — всегда привязана к метке студии */}
            <iframe
              id="map_744838200"
              src="https://makemap.2gis.ru/widget?data=eJw1jsFuhDAMRP_FvUarEEhJ-IBWve1tpVZ7QMRtIwUcBa_UXcS_10Drk-UZv5kFqAQsGF6RRuQScYbuYwG-Z4QOXrDnW0FQkAtlLLzrCwyUqIj-pI2rPo3oHDltH7IGnIcSM0eajsPjbQr4A12l_2dV8HUE3jfcX9qZ4sTiH0hKxannvYwzJ69b03hl7UnXpnLuKv8xbEBj1quCsc9nmuORuEDqGbrDrL3XxrfPtrFWQdr0nefq2nrTVI2zrRQkGoXWClaqU0qXb8T0vl-53HD9BWQPWYI"
              title={`KOHAIRR Studio — ${address.street}, ${address.city}`}
              loading="lazy"
              sandbox="allow-modals allow-forms allow-scripts allow-same-origin allow-popups allow-top-navigation-by-user-activation"
              tabIndex={-1}
              className="pointer-events-none h-[300px] w-full sm:h-[360px] md:h-[400px] lg:h-[460px]"
            />
            {/* перекрывает рекламную плашку и логотип 2ГИС снизу карты */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/85 to-transparent" />
            {/* кнопка перехода к интерактивной карте */}
            <span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-[9px] font-bold uppercase tracking-[0.22em] text-cream shadow-[0_16px_36px_-14px_rgba(33,31,26,0.6)] transition-transform duration-300 group-hover:scale-105 sm:bottom-5 sm:px-6 sm:py-3 sm:text-[10px]">
              <MapPin size={13} strokeWidth={2.2} />
              Открыть в 2ГИС
              <ArrowUpRight size={13} strokeWidth={2.2} />
            </span>
          </a>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
