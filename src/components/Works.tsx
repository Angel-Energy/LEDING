import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { works } from "../data/content";
import { Reveal } from "./Reveal";

export function Works() {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);

  useEffect(() => {
    const update = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      setLimit(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section id="works" className="section-space relative overflow-hidden border-t border-line bg-black">
      <div className="page-shell">
        <Reveal className="mb-12 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="hairline w-14" />
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">визуальные ориентиры</p>
            </div>
            <h2 className="font-display text-[clamp(1.65rem,8vw,2.25rem)] font-medium uppercase leading-[1.18] text-silver sm:text-4xl lg:text-5xl">
              Направления
              <br />
              <span className="font-serif normal-case italic tracking-normal text-mist">и эстетика</span>
            </h2>
          </div>
          <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.26em] text-ash">
            <MoveHorizontal size={16} className="text-smoke" />
            листайте примеры
          </p>
        </Reveal>
      </div>

      <div ref={viewportRef} className="overflow-hidden">
        <motion.div
          ref={trackRef}
          drag="x"
          dragConstraints={{ left: -limit, right: 0 }}
          dragElastic={0.06}
          dragMomentum={false}
          className="gallery-track-shell flex w-max cursor-grab gap-4 active:cursor-grabbing sm:gap-5 md:gap-7"
        >
          {works.map((w, i) => (
            <motion.figure
              key={w.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group w-[82vw] max-w-[300px] shrink-0 select-none sm:w-[330px] sm:max-w-none md:w-[380px]"
              data-cursor
            >
              <div className="relative overflow-hidden rounded-2xl border border-line bg-panel sm:rounded-3xl">
                <img
                  src={w.img}
                  alt={w.title}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="glass absolute left-4 top-4 rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink shadow-sm sm:left-5 sm:top-5 sm:tracking-[0.2em]">
                  {w.tag}
                </span>
                <span className="glass absolute bottom-4 right-4 rounded-full px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.25em] text-ink sm:right-5 sm:text-[11px] sm:tracking-[0.3em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <figcaption className="mt-5 pr-4">
                <p className="font-serif text-[1.35rem] font-medium leading-tight text-silver">{w.title}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-smoke">{w.desc}</p>
              </figcaption>
            </motion.figure>
          ))}

          {/* end card */}
          <a
            href="https://www.instagram.com/kohairr"
            target="_blank"
            rel="noreferrer"
            className="group flex w-[82vw] max-w-[300px] shrink-0 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-line bg-white/60 text-center transition-all duration-500 hover:border-ink/25 hover:bg-white/85 sm:w-[330px] sm:max-w-none sm:rounded-3xl md:w-[380px]"
          >
            <span className="font-display text-xl font-medium uppercase text-silver">
              Больше работ
            </span>
            <span className="font-serif text-xl font-light italic text-mist">в Instagram</span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-300 group-hover:scale-110">
              <ArrowRight size={17} strokeWidth={2.2} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
