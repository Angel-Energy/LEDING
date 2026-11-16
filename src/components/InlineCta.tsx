import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { links } from "../data/content";
import { Reveal } from "./Reveal";

interface InlineCtaProps {
  children: ReactNode;
  sub: string;
  button: string;
  href?: string;
}

/** Короткий CTA-блок между разделами — целевое действие всегда под рукой */
export function InlineCta({ children, sub, button, href = links.telegram }: InlineCtaProps) {
  return (
    <section className="border-t border-line bg-black">
      <div className="page-shell flex flex-col gap-7 py-12 sm:py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <Reveal>
          <h3 className="max-w-2xl font-serif text-[1.7rem] font-light leading-tight text-silver sm:text-4xl">
            {children}
          </h3>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-smoke">{sub}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <a href={href} target="_blank" rel="noreferrer" className="btn-light w-full shrink-0 justify-center px-5 py-4 md:w-auto md:px-8">
            {button}
            <ArrowUpRight size={15} strokeWidth={2.4} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
