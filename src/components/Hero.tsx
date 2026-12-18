import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { links } from "../data/content";
import { asset } from "../utils/asset";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.45 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 44, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const yGlow = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-black">
      <img
        src={asset("/images/silk.jpg")}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-multiply"
      />
      <motion.div style={{ y: yGlow }} className="void-glow absolute inset-0" />

      <div className="page-shell relative grid grid-cols-1 items-center gap-12 pb-16 pt-28 sm:pb-20 sm:pt-32 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-36">
        {/* ---- typography (справа: изображение слева, текст справа) ---- */}
        <motion.div variants={container} initial="hidden" animate="show" className="lg:order-2 lg:col-span-7 lg:pl-4">
          <motion.div variants={item} className="mb-7 sm:mb-9">
            <span className="glass inline-flex max-w-full items-center gap-2 rounded-full px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.18em] text-mist sm:gap-2.5 sm:px-5 sm:text-[10px] sm:tracking-[0.28em]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Александра Кондратьева · Новосибирск
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-silver"
          >
            <span className="block font-display text-[clamp(2.4rem,14vw,4.5rem)] font-medium uppercase leading-none tracking-[-0.04em] sm:text-[clamp(4rem,10vw,5.5rem)] lg:text-[clamp(4.2rem,6.5vw,6.5rem)]">
              Kohairr
            </span>
            <span className="mt-4 block max-w-2xl font-serif text-[clamp(2rem,9vw,3.2rem)] font-light italic leading-[0.98] tracking-[-0.025em] text-mist sm:mt-5 sm:text-[clamp(2.7rem,6vw,4.2rem)] lg:text-[clamp(2.7rem,3.7vw,4rem)]">
              Окрашивание и стрижки, которые идут именно вам
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-[15px] leading-relaxed text-smoke sm:mt-8 sm:text-[16px]">
            Сложные техники, здоровый блонд, выход из тёмного и индивидуальные стрижки.
            Сначала диагностика и честный план, затем результат без компромиссов к качеству волос.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a href={links.telegram} target="_blank" rel="noreferrer" className="btn-light w-full justify-center px-5 py-4 sm:w-auto sm:px-8">
              Получить консультацию
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </a>
            <a href={links.dikidi} target="_blank" rel="noreferrer" className="btn-ghost w-full justify-center px-5 py-4 sm:w-auto sm:px-8">
              Записаться онлайн
            </a>
          </motion.div>
        </motion.div>

        {/* ---- portrait слева ---- */}
        <div className="relative lg:order-1 lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-[82%] max-w-[430px] sm:w-[86%] lg:w-full"
          >
            <div className="absolute -inset-3 translate-x-5 translate-y-5 rounded-t-full rounded-b-[28px] border border-line" />
            <motion.div
              style={{ y: yImg }}
              className="relative overflow-hidden rounded-t-full rounded-b-[28px] border border-line"
            >
              <img
                src={asset("/images/hero.jpg")}
                alt="Глянцевый блонд — работа KOHAIRR Studio"
                fetchPriority="high"
                decoding="async"
                className="aspect-[3/4.1] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </motion.div>

            <div className="absolute -right-4 bottom-10 hidden items-center gap-3 rounded-2xl border border-ink/10 bg-white py-3 pl-3 pr-6 shadow-[0_18px_40px_-14px_rgba(35,32,26,0.35)] sm:flex md:-right-12">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-cream">
                <MapPin size={15} strokeWidth={2} />
              </div>
              <div className="leading-tight">
                <p className="text-[12px] font-bold text-ink">студия в центре</p>
                <p className="text-[11px] text-smoke">пр. Комсомольский, 24</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ash">листайте</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={14} className="text-smoke" />
        </motion.div>
      </motion.div>
    </section>
  );
}
