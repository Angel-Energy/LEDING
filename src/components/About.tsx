import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, GraduationCap, Scissors, Sparkles } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { education, experience, links } from "../data/content";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";
import { asset } from "../utils/asset";

const chips = [
  "индивидуальные цветовые решения",
  "сложные техники",
  "исправление чужих ошибок",
  "выход из чёрного",
  "работа с сединой",
];

export function About() {
  const [tab, setTab] = useState<"edu" | "exp">("edu");
  const list = tab === "edu" ? education : experience;

  return (
    <section id="about" className="section-space relative overflow-hidden bg-black">
      <div className="page-shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* ---- portrait ---- */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <div className="relative mx-auto max-w-[460px] pt-6 sm:pt-0">
                <div className="absolute -inset-3 -translate-x-4 translate-y-4 rounded-[34px] border border-line" />
                <div className="relative overflow-hidden rounded-[28px] border border-line">
                  <img
                    src={asset("/images/alexandra.jpg")}
                    alt="Александра Кондратьева — основатель KOHAIRR Studio"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5">
                    <div className="flex items-center justify-between rounded-xl bg-[#12100d] px-4 py-3 shadow-[0_16px_36px_-14px_rgba(0,0,0,0.5)] sm:rounded-2xl sm:px-5 sm:py-4">
                      <div>
                        <p className="font-serif text-[23px] font-medium italic leading-none text-white sm:text-[26px]">
                          Александра
                        </p>
                        <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white/85 sm:text-[10px] sm:tracking-[0.26em]">
                          основатель студии
                        </p>
                      </div>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white sm:h-10 sm:w-10">
                        <Sparkles size={16} strokeWidth={1.7} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mx-3 -mt-5 rounded-2xl border border-ink/10 bg-white px-5 py-4 shadow-[0_24px_48px_-12px_rgba(35,32,26,0.28)] sm:absolute sm:-right-6 sm:-top-8 sm:mx-0 sm:mt-0 sm:max-w-[250px] sm:rotate-2 md:-right-10">
                  <p className="font-serif text-[17px] font-medium italic leading-snug text-ink sm:text-[20px]">
                    «Блонды сами по себе не отваливаются, а выйти из чёрного — реально»
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ---- text ---- */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-6 flex items-center gap-4">
              <span className="hairline w-14" />
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">знакомство</p>
            </div>
            <h2 className="text-silver">
              <span className="block font-serif text-[clamp(2.6rem,13vw,5.25rem)] font-light leading-[1] tracking-[-0.035em]">
                Меня зовут <span className="italic text-mist">Александра</span>
              </span>
              <span className="mt-4 block max-w-xl font-display text-[clamp(0.95rem,4vw,1.2rem)] font-medium uppercase leading-[1.45] tracking-[0.12em] text-smoke">
                Я парикмахер-колорист из Новосибирска
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 max-w-2xl space-y-5 text-[15.5px] leading-relaxed text-smoke">
              <p>
                В школе я загорелась идеей стать стилистом после тысячного выпуска «Модного
                приговора», но выбрала «серьёзную» профессию экономиста. Параллельно заплетала
                подруг и красила маму — это всегда было моим призванием.
              </p>
              <p>
                В 2023-м на сезоне у Чёрного моря я решилась. Сегодня — самостоятельный мастер
                с растущей базой лояльных клиентов и фокусом на долговечный результат:
                подбираю цвет и стрижку по цветотипу, образу жизни и пожеланиям — для
                ухоженного вида без компромиссов.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <blockquote className="glass mt-9 max-w-2xl rounded-2xl p-5 sm:mt-10 sm:p-7">
              <p className="font-serif text-xl font-light italic leading-snug text-mist sm:text-[1.65rem]">
                «Берусь за то, от чего отказываются другие. Не потому что смелая — а потому
                что знаю, как рассчитать цвет, а не нарисовать его»
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex max-w-2xl flex-wrap gap-2.5">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-line bg-white/70 px-4 py-2 text-[12px] font-semibold tracking-wide text-mist transition-colors hover:border-ink/20"
                >
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>

          {/* ---- мифы, перешагнутые на пути ---- */}
          <Reveal delay={0.22} className="mt-12 max-w-2xl">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-smoke">
              Мифы, которые я перешагнула
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {[
                "«Уже поздно начинать»",
                "«Нужна художка за плечами»",
                "«Без корочки колледжа не найдёшь работу»",
              ].map((myth) => (
                <div
                  key={myth}
                  className="rounded-xl border border-line bg-white/60 px-5 py-4 font-serif text-[17px] italic text-ash line-through decoration-ink/30 decoration-1 sm:text-[18px]"
                >
                  {myth}
                </div>
              ))}
              <div className="rounded-xl border border-accent/30 bg-accent/[0.06] px-4 py-3.5">
                <p className="text-[15px] font-semibold leading-snug text-ink">
                  Сегодня — любимое дело, постоянные обучения и благодарные клиенты.
                </p>
                <p className="mt-1.5 font-serif text-[15px] italic leading-snug text-accent-deep">
                  Слушайте себя — и идите навстречу мечтам.
                </p>
              </div>
            </div>
          </Reveal>

          {/* ---- tabs: education / experience ---- */}
          <Reveal delay={0.24} className="mt-14 max-w-3xl">
            <div className="mb-8 flex items-center gap-5 border-b border-line sm:gap-8">
              {(
                [
                  { id: "edu", label: "Обучение", icon: GraduationCap },
                  { id: "exp", label: "Опыт", icon: Award },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={cn(
                    "relative flex items-center gap-2.5 pb-4 text-[11px] font-bold uppercase tracking-[0.24em] transition-colors",
                    tab === id ? "text-silver" : "text-ash hover:text-smoke"
                  )}
                >
                  <Icon size={15} strokeWidth={1.7} className={tab === id ? "text-silver" : ""} />
                  {label}
                  {tab === id && (
                    <motion.span
                      layoutId="tab-underline"
                      className="absolute -bottom-px left-0 right-0 h-[2px] rounded-full bg-silver"
                    />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.ul
                key={tab}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-0"
              >
                {list.map((row, i) => (
                  <li
                    key={row.what + i}
                    className="group flex items-start gap-3 border-b border-line/70 py-4 last:border-0 sm:items-baseline sm:gap-5"
                  >
                    <span className="font-display text-[11px] uppercase tracking-[0.2em] text-ash transition-colors group-hover:text-mist">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                      <span className="text-[14px] font-bold text-silver transition-transform duration-300 group-hover:translate-x-1">
                        {row.place}
                      </span>
                      <span className="max-w-[420px] text-[13.5px] leading-snug text-smoke sm:text-right">
                        {row.what}
                      </span>
                    </div>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>

            <p className="mt-8 flex items-center gap-2.5 text-[13.5px] italic text-ash sm:text-[14px]">
              <Scissors size={15} className="text-smoke" />
              Первые полтора года работала в двух местах одновременно — чтобы проработать визуал и технику.
            </p>
            <p className="mt-3 flex items-center gap-2.5 text-[13.5px] leading-relaxed text-smoke sm:text-[14px]">
              <GraduationCap size={15} className="shrink-0 text-accent-deep" />
              <span>
                Обучение здесь не заканчивается: новые техники сразу попадают в работу с вами —{" "}
                <a
                  href={links.channel}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 font-semibold text-accent-deep underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  следите в канале
                  <ArrowUpRight size={11} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
