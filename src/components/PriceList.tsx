import { Sparkle, MessageCircle, RefreshCw } from "lucide-react";
import { priceGroups, links, priceUpdated } from "../data/content";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";

function PriceRow({ label, price }: { label: string; price: string }) {
  return (
    <div className="flex items-end gap-2 py-[9px] sm:items-baseline sm:gap-4">
      <span className="min-w-0 text-[13px] font-semibold leading-snug text-mist sm:text-[14px]">{label}</span>
      <span className="mb-[3px] flex-1 border-b border-dotted border-smoke/45" />
      <span className="whitespace-nowrap font-display text-[10px] font-medium tracking-wide text-silver sm:text-[13px]">
        {price}
      </span>
    </div>
  );
}

export function PriceList() {
  return (
    <section id="price" className="section-space relative overflow-hidden border-t border-line bg-void">
      <div className="page-shell">
        <Reveal className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="hairline w-14" />
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">kohairr studio</p>
            </div>
            <h2 className="font-display text-3xl font-medium uppercase leading-[1.1] text-silver sm:text-5xl lg:text-6xl">
              Прайс<span className="text-hollow">-</span>лист
            </h2>
          </div>
          <p className="max-w-sm text-[13.5px] leading-relaxed text-smoke">
            Прозрачные цены без сюрпризов. Точная стоимость рассчитывается после диагностики
            волос и обсуждения желаемого результата.
          </p>
          <p className="mt-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-ash">
            <RefreshCw size={11} strokeWidth={2.2} className="text-accent-deep" />
            Обновлено: {priceUpdated}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {priceGroups.map((group, gi) => (
            <Reveal
              key={group.title}
              delay={(gi % 2) * 0.08}
              className="h-full"
            >
              <div
                className={cn(
                  "flex h-full flex-col rounded-3xl border p-5 transition-all duration-500 sm:p-9",
                  group.featured
                    ? "border-accent/40 bg-accent/[0.06] hover:border-accent/70 hover:bg-accent/[0.09]"
                    : "border-line bg-white/70 hover:border-ink/15 hover:bg-white/85"
                )}
              >
                <div className="mb-5 flex flex-col items-start gap-3 min-[420px]:flex-row min-[420px]:justify-between">
                  <h3 className="font-serif text-[1.7rem] font-medium italic leading-tight text-silver">
                    {group.title}
                  </h3>
                  {group.featured ? (
                    <span className="mt-1.5 shrink-0 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                      выбирают чаще
                    </span>
                  ) : (
                    <Sparkle size={15} strokeWidth={1.6} className="mt-2 shrink-0 text-smoke" />
                  )}
                </div>
                {group.note && (
                  <p className="mb-4 text-[12.5px] leading-relaxed text-ash">{group.note}</p>
                )}
                <div className="mt-auto">
                  {group.rows.map((row) => (
                    <PriceRow key={row.label} label={row.label} price={row.price} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.16} className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="font-serif text-xl italic text-mist">
            Не нашли свою ситуацию? — пришлите фото волос, рассчитаю точно.
          </p>
          <a href={links.telegram} target="_blank" rel="noreferrer" className="btn-light w-full justify-center px-5 py-4 sm:w-auto sm:px-8">
            <MessageCircle size={15} strokeWidth={2} />
            Рассчитать мою услугу
          </a>
        </Reveal>
      </div>
    </section>
  );
}
