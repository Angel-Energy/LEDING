import { Check, X } from "lucide-react";
import { Reveal } from "./Reveal";

const notHere = [
  "Навязанных услуг ради чека",
  "«Идеальных» фото с фильтрами",
  "Советов из интернета вместо диагностики",
];

const here = [
  "Профессиональный взгляд на задачу",
  "Честные разборы и прогноз результата",
  "Ответы на вопросы, которые стесняются задать мастеру",
];

export function Principles() {
  return (
    <section className="section-space relative overflow-hidden bg-black">
      <div className="page-shell">
        <Reveal className="mb-12 text-center md:mb-16">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.32em] text-smoke">
            принципы студии
          </p>
          <h2 className="mx-auto max-w-3xl font-serif text-3xl font-light leading-[1.08] text-silver sm:text-5xl">
            Я продаю не услуги,
            <span className="italic text-mist"> а точность результата</span>
          </h2>
        </Reveal>

        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-line bg-white/60 p-7 sm:p-9">
              <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.28em] text-ash">
                Здесь не будет
              </p>
              <ul className="space-y-4">
                {notHere.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-ash">
                      <X size={12} strokeWidth={2.2} />
                    </span>
                    <span className="text-[13.5px] font-medium leading-snug text-smoke line-through decoration-ink/25 decoration-1">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-accent/30 bg-accent/[0.05] p-7 sm:p-9">
              <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.28em] text-accent-deep">
                Здесь будет
              </p>
              <ul className="space-y-4">
                {here.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-cream">
                      <Check size={12} strokeWidth={2.6} />
                    </span>
                    <span className="text-[13.5px] font-semibold leading-snug text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-10 text-center">
          <p className="mx-auto max-w-2xl font-serif text-xl font-light italic leading-snug text-mist sm:text-2xl">
            «Если безопасного пути к вашей идее нет — скажу прямо и предложу альтернативу»
          </p>
        </Reveal>
      </div>
    </section>
  );
}
