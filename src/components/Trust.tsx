import { ArrowUpRight, FlaskConical, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import { links } from "../data/content";
import { Reveal } from "./Reveal";

const reasons = [
  {
    icon: FlaskConical,
    value: "Диагностика",
    text: "Оцениваю историю, структуру и состояние волос до начала работы.",
  },
  {
    icon: ShieldCheck,
    value: "Честный план",
    text: "Объясняю риски и не предлагаю агрессивное осветление ради быстрого эффекта.",
  },
  {
    icon: GraduationCap,
    value: "7+ обучений",
    text: "Колористика, Air Touch, химия составов, стрижки и работа со сложными случаями.",
  },
  {
    icon: MapPin,
    value: "Центр города",
    text: "Студия в пяти минутах от метро «Площадь Ленина».",
  },
];

export function Trust() {
  return (
    <section className="section-space border-y border-line bg-void">
      <div className="page-shell">
        <Reveal className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.32em] text-smoke">
              Почему мне доверяют волосы
            </p>
            <h2 className="max-w-2xl font-serif text-3xl font-light leading-[1.02] text-silver sm:text-5xl">
              Почему мне доверяют
              <span className="italic text-mist"> сложные случаи?</span>
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-smoke lg:justify-self-end">
            Моя задача не просто изменить цвет сегодня, а сохранить качество волос и сделать
            результат удобным в носке и домашнем уходе.
          </p>
        </Reveal>

        <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <Reveal key={reason.value} delay={index * 0.07} className="h-full">
              <div className="h-full border-b border-line py-9 sm:px-7 sm:py-10 lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
                <reason.icon size={22} strokeWidth={1.6} className="mb-8 text-accent-deep" />
                <p className="font-display text-[14px] font-medium uppercase tracking-[0.08em] text-silver">
                  {reason.value}
                </p>
                <p className="mt-4 max-w-[240px] text-[13.5px] leading-relaxed text-smoke">{reason.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <a
            href={links.channel}
            target="_blank"
            rel="noreferrer"
            className="group flex items-start gap-2.5 text-center text-[12px] font-semibold leading-relaxed tracking-wide text-smoke transition-colors hover:text-silver sm:items-center"
          >
            Слова клиентов — важнее моих: честные отзывы и разборы работ в Telegram-канале
            <ArrowUpRight
              size={14}
              strokeWidth={2}
              className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}