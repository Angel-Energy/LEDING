import { Sparkle } from "lucide-react";
import { marqueeWords } from "../data/content";
import { cn } from "../utils/cn";

export function Marquee({ fast = false }: { fast?: boolean }) {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div className="relative overflow-hidden border-y border-line bg-black py-5">
      <div className={cn("flex w-max items-center", fast ? "animate-marquee-fast" : "animate-marquee")}>
        {row.map((word, i) => (
          <div key={i} className="flex items-center">
            <span
              className={cn(
                "whitespace-nowrap px-7 font-display text-lg font-light uppercase tracking-[0.14em] md:text-xl",
                i % 2 === 0 ? "text-mist" : "text-hollow"
              )}
            >
              {word}
            </span>
            <Sparkle size={11} strokeWidth={1.6} className="shrink-0 text-ash" />
          </div>
        ))}
      </div>
    </div>
  );
}
