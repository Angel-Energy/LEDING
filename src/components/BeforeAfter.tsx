import { useRef, useState } from "react";
import { ChevronsLeftRight, MoveHorizontal } from "lucide-react";
import { beforeAfterPairs, type BeforeAfterPair } from "../data/beforeAfter";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";
import { asset } from "../utils/asset";

function CompareCard({ pair, index }: { pair: BeforeAfterPair; index: number }) {
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);

  const move = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, next)));
  };

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <figure className="group h-full">
        <div
          ref={frameRef}
          role="slider"
          tabIndex={0}
          aria-label={`Сравнение: ${pair.title}`}
          aria-valuenow={Math.round(pos)}
          aria-valuemin={0}
          aria-valuemax={100}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 5));
            if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 5));
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            move(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e.clientX);
          }}
          className={cn(
            "relative aspect-[4/5] cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-line bg-panel sm:rounded-3xl",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          )}
        >
          {/* после — нижний слой */}
          <img
            src={asset(pair.after)}
            alt={`После — ${pair.title}`}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* до — верхний слой, обрезанный ползунком */}
          <img
            src={asset(pair.before)}
            alt={`До — ${pair.title}`}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          />

          {/* подписи */}
          <span className="glass absolute left-3 top-3 rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-ink sm:left-4 sm:top-4 sm:px-4 sm:text-[10px] sm:tracking-[0.22em]">
            До
          </span>
          <span className="glass absolute right-3 top-3 rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-ink sm:right-4 sm:top-4 sm:px-4 sm:text-[10px] sm:tracking-[0.22em]">
            После
          </span>

          {/* разделитель */}
          <div
            className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.25)]"
            style={{ left: `calc(${pos}% - 0.5px)` }}
          />
          <div
            className="pointer-events-none absolute top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12"
            style={{ left: `${pos}%` }}
          >
            <ChevronsLeftRight size={18} strokeWidth={2} />
          </div>

          {/* лёгкая тень снизу для читаемости подписей */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent" />
        </div>

        <figcaption className="mt-4 flex flex-col gap-1 px-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <p className="font-serif text-[1.35rem] font-medium leading-tight text-silver">{pair.title}</p>
          <p className="text-[13px] leading-snug text-smoke sm:max-w-[55%] sm:text-right">{pair.note}</p>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function BeforeAfter() {
  // Пока нет проверенных пар, раздел не показывается посетителям.
  if (beforeAfterPairs.length === 0) return null;

  return (
    <section className="section-space relative overflow-hidden border-t border-line bg-void">
      <div className="page-shell">
        <Reveal className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="hairline w-14" />
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">до / после</p>
            </div>
            <h2 className="font-display text-[clamp(1.65rem,8vw,2.25rem)] font-medium uppercase leading-[1.18] text-silver sm:text-4xl lg:text-5xl">
              Результат{" "}
              <span className="font-serif normal-case italic tracking-normal text-mist">видно сразу</span>
            </h2>
          </div>
          <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.26em] text-ash">
            <MoveHorizontal size={16} className="text-smoke" />
            тяните за ползунок
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-10">
          {beforeAfterPairs.map((pair, i) => (
            <CompareCard key={pair.title} pair={pair} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
