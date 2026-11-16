import { ArrowUpRight, Heart, Send, MessageCircle } from "lucide-react";
import { address, links, navItems } from "../data/content";
import { scrollToSection } from "../lib/lenis";
import { InstagramIcon } from "./icons";
import { Marquee } from "./Marquee";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-void text-silver">
      <Marquee fast />

      <div className="page-shell relative pb-8 pt-16 sm:pb-10 sm:pt-20 lg:pt-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-12">
          <div className="md:col-span-2 lg:col-span-5">
            <p className="font-display text-2xl font-medium uppercase tracking-[0.2em] text-silver sm:text-3xl sm:tracking-[0.24em]">
              Kohairr
            </p>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.5em] text-smoke">Studio</p>
            <p className="mt-7 max-w-sm text-[14px] leading-relaxed text-smoke">
              Твоя индивидуальность. Моя работа. Твой новый образ.
              Студия в центре Новосибирска — {address.street}, {address.metro}.
            </p>
          </div>

          <div className="md:col-span-1 lg:col-span-3">
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-ash">навигация</p>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-3.5 sm:block sm:space-y-3.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToSection(item.href, item.href === "#contacts" ? -160 : -76)}
                    className="group flex items-center gap-2 text-[14.5px] font-semibold text-mist transition-colors hover:text-ink"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-1 lg:col-span-4">
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-ash">связь со мной</p>
            <ul className="space-y-3.5">
              {[
                { label: "Telegram — @kondrata_99", href: links.telegram, icon: Send },
                { label: "Instagram — @kohairr", href: links.instagram, icon: InstagramIcon },
                { label: "ВКонтакте — kohair", href: links.vk, icon: MessageCircle },
              ].map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 text-[14px] font-semibold text-mist transition-colors hover:text-ink"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                      <s.icon size={14} strokeWidth={1.7} />
                    </span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-ash sm:mt-16 sm:flex-row sm:text-left sm:text-[11px] sm:tracking-[0.22em]">
          <span>© 2026 Kohairr Studio</span>
          <a href="#privacy" className="normal-case tracking-normal text-smoke transition-colors hover:text-ink">
            Политика конфиденциальности
          </a>
          <span className="flex items-center gap-2 normal-case tracking-normal text-smoke">
            с любовью, Александра KoHair
            <Heart size={12} className="text-mist" />
          </span>
        </div>
      </div>
    </footer>
  );
}
