import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface Persona {
  name: string;
  pain: string;
  solution: string;
}

const personas: Persona[] = [
  {
    name: "Устали от желтизны",
    pain: "Через две недели после окрашивания цвет снова уходит в рыжину.",
    solution: "Подбираю нюанс под ваш собственный пигмент и даю простой домашний ритуал — благородный тон держится месяцами.",
  },
  {
    name: "Хотите «дорого», но не разбираетесь в составах",
    pain: "Не хочется тратить время на изучение химии и марок ухода.",
    solution: "Составы, технику и домашний уход беру на себя — объясняю простыми словами и только то, что реально нужно.",
  },
  {
    name: "Боитесь сказать мастеру «нет»",
    pain: "Опасаетесь, что вместо запроса вам предложат агрессивное осветление.",
    solution: "У меня можно возражать: сначала диагностика, честный прогноз и план — решение всегда принимаете вы.",
  },
  {
    name: "Ищете, кому доверить голову",
    pain: "В прямом и переносном смысле: страшно снова испортить волосы.",
    solution: "Смотрите честные разборы и отзывы в моём Telegram-канале — и приходите, когда появится доверие.",
  },
];

export function Personas() {
  return (
    <section className="section-space relative overflow-hidden border-t border-line bg-black">
      <div className="page-shell">
        <Reveal className="mb-12 md:mb-16">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.32em] text-smoke">
            проверка совпадения
          </p>
          <h2 className="max-w-3xl font-serif text-3xl font-light leading-[1.08] text-silver sm:text-5xl">
            Вам ко мне, <span className="italic text-mist">если…</span>
          </h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {personas.map((persona, i) => (
            <Reveal key={persona.name} delay={i * 0.07} className="h-full">
              <div className="group flex h-full flex-col rounded-3xl border border-line bg-white/60 p-7 transition-all duration-500 hover:border-accent/40 hover:bg-white/85 sm:p-8">
                <span className="font-display text-[11px] uppercase tracking-[0.25em] text-ash transition-colors group-hover:text-accent-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif text-[1.6rem] font-light italic leading-tight text-silver">
                  {persona.name}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-smoke">{persona.pain}</p>
                <div className="mt-5 flex items-start gap-3 border-t border-line pt-5">
                  <ArrowRight size={14} strokeWidth={2.2} className="mt-1 shrink-0 text-accent" />
                  <p className="text-[13.5px] font-medium leading-relaxed text-mist">{persona.solution}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10 text-center">
          <p className="mx-auto max-w-2xl text-[13.5px] leading-relaxed text-smoke">
            Не узнали себя ни в одном портрете? Это нормально — выше собраны самые частые истории,
            а ваша может быть уникальной. Аватар — точка старта, а не шаблон: напишите мне, и
            разберём вашу ситуацию индивидуально.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
