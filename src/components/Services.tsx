import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Target } from "lucide-react";
import { services } from "../data/content";
import { Reveal } from "./Reveal";

export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="section-space relative overflow-hidden border-t border-line bg-void">
      <div className="page-shell relative">
        <Reveal className="mb-12 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="hairline w-14" />
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">услуги</p>
            </div>
            <h2 className="max-w-4xl break-words font-display text-[clamp(1.65rem,8vw,2.25rem)] font-medium uppercase leading-[1.18] text-silver sm:text-4xl lg:text-[2.9rem]">
              Какая услуга{" "}
              <span className="font-serif normal-case italic tracking-normal text-mist">решит</span>{" "}
              вашу задачу?
            </h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-smoke">
            Каждая услуга начинается с диагностики волос и честного разговора о желаемом результате.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_420px]">
          {/* ---- rows ---- */}
          <div>
            {services.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.04} y={22}>
                <div
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  data-cursor
                  className="group cursor-pointer border-b border-line py-6 first:border-t md:py-8"
                >
                  <div className="flex items-start gap-3 sm:gap-5 md:items-center md:gap-8">
                    <span className="mt-1 font-display text-[11px] uppercase tracking-[0.2em] text-ash transition-colors group-hover:text-mist md:mt-0">
                      {s.num}
                    </span>

                    <img
                      src={s.img}
                      alt={s.title}
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-line sm:h-16 sm:w-16 sm:rounded-2xl lg:hidden"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="break-words font-serif text-[1.35rem] font-light leading-tight text-silver transition-all duration-500 group-hover:italic sm:text-3xl md:text-[2rem] md:group-hover:translate-x-2">
                        {s.title}
                        {s.featured && (
                          <span className="mt-2 block w-fit rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-sans text-[8px] font-bold uppercase not-italic tracking-[0.18em] text-accent transition-none group-hover:translate-x-0 group-hover:not-italic sm:ml-3 sm:mt-0 sm:inline-block sm:align-middle sm:text-[9px] sm:tracking-[0.2em]">
                            хит студии
                          </span>
                        )}
                      </h3>
                      <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-smoke">{s.desc}</p>
                      <p className="mt-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-deep">
                        <Target size={11} strokeWidth={2.4} />
                        {s.task}
                      </p>
                      <span className="mt-3 inline-flex rounded-full border border-line bg-white/70 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-mist md:hidden">
                        {s.price}
                      </span>
                    </div>

                    <div className="hidden flex-col items-end gap-3 md:flex">
                      <span className="glass whitespace-nowrap rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-mist">
                        {s.price}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-silver opacity-0 transition-all duration-400 group-hover:border-ink group-hover:bg-ink group-hover:text-cream group-hover:opacity-100">
                        <ArrowUpRight size={14} strokeWidth={2} />
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            {/* честно: ограничения техник, а не только преимущества */}
            <Reveal delay={0.1} y={22}>
              <div className="mt-10 rounded-2xl border border-accent/25 bg-accent/[0.05] p-6 sm:p-8">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-accent-deep">
                  Честно и про ограничения
                </p>
                <ul className="grid gap-2.5 sm:grid-cols-3">
                  {[
                    "Тотал блонд требует ежемесячной коррекции корней — иначе «полосы».",
                    "Яркие тонирования со временем вымываются — планируем освежение заранее.",
                    "Выход из тёмного часто поэтапный — не за один визит, но без потери длины.",
                  ].map((note) => (
                    <li key={note} className="text-[12.5px] leading-snug text-mist">
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* ---- sticky preview ---- */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <Reveal delay={0.15}>
                <div className="relative">
                  <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-t-full rounded-b-[24px] border border-line" />
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[24px] border border-line bg-panel">
                    <AnimatePresence mode="popLayout">
                      <motion.img
                        key={services[active].img}
                        src={services[active].img}
                        alt={services[active].title}
                        loading="lazy"
                        decoding="async"
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="font-serif text-xl font-medium italic text-white">{services[active].title}</p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.26em] text-white/85">
                        {services[active].price}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-center text-[10px] font-bold uppercase tracking-[0.28em] text-ash">
                  наведите на услугу — покажем результат
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
