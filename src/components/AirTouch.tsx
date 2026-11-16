import { ArrowUpRight, Sparkle } from "lucide-react";
import { airTouchReasons, links } from "../data/content";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";

interface TimelineRow {
  label: string;
  note: string;
  points: number[];
  dim: boolean;
}

const timeline: TimelineRow[] = [
  {
    label: "Классическое мелирование",
    note: "коррекция каждые 3–4 недели",
    points: [0.8, 1.6, 2.4, 3.2, 4, 4.8, 5.6],
    dim: true,
  },
  {
    label: "Air Touch · ~70% блонда",
    note: "обновление раз в 3–4 месяца",
    points: [0.1, 3.5],
    dim: false,
  },
  {
    label: "Air Touch · ~50% блонда",
    note: "обновление раз в 5–6 месяцев",
    points: [0.1, 5.5],
    dim: false,
  },
];

export function AirTouch() {
  return (
    <section className="section-space relative overflow-hidden border-t border-line bg-black">
      <div className="page-shell relative">
        <Reveal className="mb-12 text-center md:mb-20">
          <p className="mb-5 flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">
            <Sparkle size={12} className="text-mist" />
            почему выбирают технику
            <Sparkle size={12} className="text-mist" />
          </p>
          <h2 className="font-display text-[clamp(1.65rem,8vw,2.25rem)] font-medium uppercase leading-[1.18] text-silver sm:text-4xl lg:text-5xl">
            3 причины сделать{" "}
            <span className="font-serif normal-case italic tracking-normal text-mist">Air-Touch</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {airTouchReasons.map((r, i) => (
            <Reveal key={r.num} delay={i * 0.1} className="h-full">
              <div className="group flex h-full flex-col rounded-3xl border border-line bg-white/70 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-ink/20 hover:bg-panel sm:p-8 md:p-10">
                <span className="font-display text-5xl font-medium text-hollow transition-all duration-500 group-hover:text-silver group-hover:[-webkit-text-stroke:0px] md:text-6xl">
                  {r.num}
                </span>
                <h3 className="mt-6 font-serif text-[1.55rem] font-medium leading-tight text-silver sm:mt-8 sm:text-[1.7rem]">
                  {r.title}
                </h3>
                <p className="mt-4 text-[14px] leading-relaxed text-smoke">{r.text}</p>
                <div className="mt-auto pt-8">
                  <span className="hairline block w-full" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ---- infographic: график коррекций ---- */}
        <Reveal delay={0.15} className="mt-12 sm:mt-16">
          <div className="rounded-3xl border border-line bg-white/70 p-5 sm:p-10">
            <div className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="font-serif text-2xl font-light italic text-silver sm:text-3xl">
                Как часто нужна коррекция?
              </h3>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ash">
                шкала — 6 месяцев после окрашивания
              </p>
            </div>

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-ash sm:hidden">
              проведите по шкале →
            </p>
            <div className="no-scrollbar overflow-x-auto pb-2">
              <div className="min-w-[560px]">
                <div className="mb-3 flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-ash">
                  {["старт", "1", "2", "3", "4", "5", "6 мес"].map((m) => (
                    <span key={m} className="w-8 text-center first:text-left last:w-auto last:text-right">
                      {m}
                    </span>
                  ))}
                </div>

            <div className="space-y-7">
              {timeline.map((row) => (
                <div key={row.label}>
                  <p className="mb-2.5 flex flex-wrap items-baseline gap-x-3 text-[13px] font-bold text-mist">
                    {row.label}
                    <span className="text-[12px] font-semibold normal-case text-ash">— {row.note}</span>
                  </p>
                  <div className="relative h-11 rounded-full border border-line bg-white">
                    <div className="absolute inset-0 ml-[16.66%] grid grid-cols-5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="border-l border-line" />
                      ))}
                    </div>
                    {/* линии между визитами */}
                    {row.points.slice(1).map((p, pi) => (
                      <span
                        key={`line-${p}`}
                        className={cn(
                          "absolute top-1/2 h-px -translate-y-1/2",
                          row.dim ? "bg-smoke/25" : "bg-accent/35"
                        )}
                        style={{
                          left: `${(row.points[pi] / 6) * 100}%`,
                          width: `${((p - row.points[pi]) / 6) * 100}%`,
                        }}
                      />
                    ))}
                    {/* точки визитов */}
                    {row.points.map((p, pi) => {
                      const isStart = pi === 0;
                      return (
                        <span
                          key={p}
                          className={cn(
                            "absolute top-1/2 block -translate-x-1/2 -translate-y-1/2 rounded-full",
                            row.dim
                              ? "h-2.5 w-2.5 bg-smoke/70"
                              : "h-3.5 w-3.5 bg-accent shadow-[0_0_16px_rgba(217,119,87,0.55)]",
                            isStart && !row.dim && "bg-silver shadow-none"
                          )}
                          style={{ left: `${(p / 6) * 100}%` }}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
              </div>
            </div>

            <p className="mt-8 text-[12.5px] italic leading-relaxed text-ash">
              Коралловые точки — визиты в студию. Чем меньше блонда в технике, тем реже коррекция.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-12 flex justify-center">
          <a href={links.telegram} target="_blank" rel="noreferrer" className="btn-ghost w-full justify-center px-5 py-4 sm:w-auto sm:px-8">
            Обсудить Air-Touch
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
