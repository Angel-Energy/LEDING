import { Check, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

interface Story {
  num: string;
  title: string;
  situation: string;
  solution: string;
  result: string;
}

const stories: Story[] = [
  {
    num: "01",
    title: "Тотал блонд без «полос»",
    situation: "Клиентка пришла ещё в июле с задачей длинного живого блонда без желтизны.",
    solution: "Выстроили график ежемесячных коррекций корней + простой домашний уход.",
    result: "Ровный осветлённый корень, блеск и длина сохранены — результат держится совместной работой мастера и клиента.",
  },
  {
    num: "02",
    title: "Неоновая фантазия с «хвостом на будущее»",
    situation: "Запрос: Air Touch + сине-фиолетовое тонирование, но «чтобы не смылось».",
    solution: "Подобрала достаточно стойкие пигментные красители, которые при этом хорошо выводятся.",
    result: "Стойкость удовлетворила запрос, а лазейка в выведении оставила свободу для следующих экспериментов.",
  },
  {
    num: "03",
    title: "Объём вместо ежедневного мытья",
    situation: "Корни визуально «липли» — голова выглядела грязной уже на следующий день.",
    solution: "Прикорневой объём Волюмакс (флисинг) с фиксирующим составом у корней.",
    result: "Мягкий объём на 2–3 месяца без заломов и гофре; мытьё стало нужно раз в 2–3 дня вместо ежедневного.",
  },
];

export function CaseStories() {
  return (
    <section className="section-space relative overflow-hidden border-t border-line bg-black">
      <div className="page-shell">
        <Reveal className="mb-12 md:mb-16">
          <div className="mb-6 flex items-center gap-4">
            <span className="hairline w-14" />
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">истории из практики</p>
          </div>
          <h2 className="max-w-3xl font-serif text-3xl font-light leading-[1.08] text-silver sm:text-5xl">
            Кейсы, а не <span className="italic text-mist">обещания</span>
          </h2>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-3">
          {stories.map((story, i) => (
            <Reveal key={story.num} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-line bg-white/70 p-7 transition-all duration-500 hover:border-accent/40 hover:bg-white/85 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[11px] uppercase tracking-[0.25em] text-ash">
                    кейс {story.num}
                  </span>
                  <Sparkles size={14} className="text-accent" />
                </div>

                <h3 className="mt-4 font-serif text-[1.55rem] font-medium leading-tight text-silver">
                  {story.title}
                </h3>

                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="mb-1 text-[9px] font-bold uppercase tracking-[0.24em] text-ash">Ситуация</dt>
                    <dd className="text-[13.5px] leading-relaxed text-smoke">{story.situation}</dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-[9px] font-bold uppercase tracking-[0.24em] text-ash">Решение</dt>
                    <dd className="text-[13.5px] leading-relaxed text-smoke">{story.solution}</dd>
                  </div>
                  <div className="rounded-xl border border-accent/25 bg-accent/[0.06] p-4">
                    <dt className="mb-1.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.24em] text-accent-deep">
                      <Check size={11} strokeWidth={2.6} />
                      Результат
                    </dt>
                    <dd className="text-[13px] font-medium leading-relaxed text-ink">{story.result}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
