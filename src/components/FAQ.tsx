import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";

const faqs = [
  {
    q: "Блонд желтеет через две недели — это норма?",
    a: "Нет. Желтизна — следствие неправильно подобранного нюанса или отсутствия поддерживающего ухода. Я подбираю тон под ваш собственный пигмент и объясняю простой домашний ритуал, поэтому цвет остаётся благородным месяцами, а не неделями.",
  },
  {
    q: "Как выйти из чёрного без осветления порошком?",
    a: "Реально. Я рассчитываю цвет, а не «рисую» его: работаю мягкими техниками выведения пигмента. Это может занять больше времени, зато сохраняет качество волос и длину — выходим из тёмного без жертв.",
  },
  {
    q: "Как часто придётся обновлять Air Touch?",
    a: "Раз в 3–4 месяца при ~70% блонда и раз в 5–6 месяцев при ~50%. Корни отрастают незаметно, резких границ нет — салон перестаёт быть обязательной ежемесячной программой. Экономия времени важна, не так ли?",
  },
  {
    q: "Что будет, если пропустить коррекцию тотал блонда?",
    a: "Честно: «полос» на корне не избежать, каким бы скиллом не обладал мастер. Поэтому мы сразу строим график коррекций и домашнего ухода — только так блонд остаётся длинным, блестящим и живым.",
  },
  {
    q: "Сколько держится прикорневой объём Волюмакс?",
    a: "2–3 месяца, и в 95% случаев он мягко «срастает» сам, без снятия. Приятный бонус: корни визуально дольше остаются чистыми, поэтому голову можно мыть реже — раз в 2–3 дня вместо ежедневного ритуала.",
  },
  {
    q: "Можно прийти с «безумной» идеей?",
    a: "Нужно. Сине-фиолетовое тонирование, креативные стрижки — я мастер с гибким мышлением. Подберу стойкость пигмента под ваш запрос, но оставлю лазейку для будущих экспериментов: сегодня ярко, завтра — новая глава.",
  },
  {
    q: "Придётся просидеть в кресле полдня?",
    a: "Скажу честно и заранее: сложное окрашивание — это один визит на 4–6 часов, зато потом вы свободны на 3–6 месяцев. Точную продолжительность называю до записи, чтобы вы спланировали день: можно работать с ноутбуком или смотреть сериал — время в кресле проходит как одна поездка.",
  },
  {
    q: "Почему Air Touch дороже обычного мелирования?",
    a: "Честно: внутри две полноценные процедуры — осветление в технике и тонирование, плюс индивидуальный расчёт оттенка и несколько часов кропотливой работы. Но считайте полную стоимость носки: корни отрастают без резкой границы, поэтому коррекция нужна раз в 3–6 месяцев, а не каждый месяц. В пересчёте на год техника обычно выходит выгоднее.",
  },
  {
    q: "Мне неловко менять мастера — это нормально?",
    a: "Абсолютно нормально и очень частая ситуация. Приходите сначала просто на консультацию без обязательств: посмотрю волосы, обсудим план и цену. Я не критикую чужую работу — разберу деликатно, что есть сейчас, и что можно улучшить. А решите остаться у своего мастера — тоже честный ответ.",
  },
  {
    q: "Почему вы не стрижёте «по картинке»?",
    a: "Потому что картинка — это чужое лицо и чужие волосы. Сначала я смотрю ваш овал, структуру и густоту, образ жизни и готовность укладываться — и только потом предлагаю форму. Так стрижка будет работать на вас, а не только в день похода в салон.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-space relative overflow-hidden border-t border-line bg-void">
      <div className="page-shell max-w-[1080px]">
        <Reveal className="mb-12 text-center md:mb-18">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.32em] text-smoke">
            вопросы, которые стесняются задать мастеру
          </p>
          <h2 className="font-display text-[clamp(1.65rem,8vw,2.25rem)] font-medium uppercase leading-[1.18] text-silver sm:text-4xl lg:text-5xl">
            Вся правда{" "}
            <span className="font-serif normal-case italic tracking-normal text-mist">о ваших волосах</span>
          </h2>
        </Reveal>

        <div>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04} y={18}>
                <div className="border-b border-line first:border-t">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-3 py-5 text-left sm:gap-6 md:py-7"
                  >
                    <span className="flex min-w-0 items-start gap-3 sm:items-baseline sm:gap-5">
                      <span className="mt-1 shrink-0 font-display text-[9px] uppercase tracking-[0.16em] text-ash sm:mt-0 sm:text-[10px] sm:tracking-[0.2em]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "font-serif text-[1.1rem] font-light leading-snug transition-all duration-300 sm:text-2xl",
                          isOpen ? "italic text-silver" : "text-mist group-hover:text-silver"
                        )}
                      >
                        {f.q}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-400",
                        isOpen
                          ? "rotate-45 border-accent bg-accent text-cream"
                          : "border-line text-silver group-hover:border-ink/30"
                      )}
                    >
                      <Plus size={15} strokeWidth={2} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-7 pl-0 text-[14px] leading-relaxed text-smoke sm:pl-12 sm:text-[15px]">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
