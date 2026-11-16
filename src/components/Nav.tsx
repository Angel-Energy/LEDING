import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Send, X } from "lucide-react";
import { links, navItems } from "../data/content";
import { scrollToSection } from "../lib/lenis";
import { cn } from "../utils/cn";

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick ?? (() => window.scrollTo({ top: 0, behavior: "smooth" }))}
      className="flex items-center gap-2.5"
      aria-label="KOHAIRR Studio — наверх"
    >
      <span className="font-display text-[15px] font-semibold uppercase tracking-[0.28em] text-silver">
        Kohairr
      </span>
      <span className="mt-0.5 hidden rounded-full border border-line px-2.5 py-[3px] text-[9px] font-bold uppercase tracking-[0.24em] text-smoke min-[370px]:inline-flex">
        studio
      </span>
    </button>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* scrollspy — подсвечиваем текущий раздел в меню */
  useEffect(() => {
    const onSpy = () => {
      const threshold = window.innerHeight * 0.35;
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;
      let current = "";
      navItems.forEach(({ href }) => {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top <= threshold) current = href;
      });
      if (atBottom && document.getElementById("contacts")) {
        current = navItems[navItems.length - 1].href;
      }
      setActive(current);
    };
    onSpy();
    window.addEventListener("scroll", onSpy, { passive: true });
    window.addEventListener("resize", onSpy);
    return () => {
      window.removeEventListener("scroll", onSpy);
      window.removeEventListener("resize", onSpy);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    const offset = href === "#contacts" ? -160 : -76;
    setTimeout(() => scrollToSection(href, offset), open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4 sm:pt-4"
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1280px] items-center justify-between rounded-full px-4 py-3 transition-all duration-500 sm:px-5 md:px-6",
            scrolled
              ? "glass shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]"
              : "border border-transparent bg-transparent"
          )}
        >
          <Logo />

          <nav className="hidden items-center gap-7 xl:flex">
            {navItems.map((item) => {
              const isActive = active === item.href;
              return (
                <button
                  key={item.href}
                  onClick={() => go(item.href)}
                  className={cn(
                    "group relative text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:text-silver",
                    isActive ? "text-silver" : "text-smoke"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full transition-all duration-300",
                      isActive ? "bg-accent opacity-100" : "bg-silver opacity-0 group-hover:opacity-100"
                    )}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={links.telegram}
              target="_blank"
              rel="noreferrer"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-line text-silver transition-all duration-300 hover:border-ink hover:bg-ink hover:text-cream sm:flex"
              aria-label="Telegram"
            >
              <Send size={15} strokeWidth={1.8} />
            </a>
            <a href={links.dikidi} target="_blank" rel="noreferrer" className="btn-light hidden px-6 py-3 sm:inline-flex">
              Записаться
              <ArrowUpRight size={13} strokeWidth={2.4} />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-silver xl:hidden"
              aria-label="Меню"
            >
              <Menu size={17} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#f8f6f0]/97 backdrop-blur-2xl"
          >
            <div className="shrink-0 px-5 pb-4 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6 sm:py-6">
              <div className="flex items-center justify-between">
              <Logo onClick={() => setOpen(false)} />
              <button
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-silver"
                aria-label="Закрыть"
              >
                <X size={18} strokeWidth={1.8} />
              </button>
              </div>
            </div>
            <nav className="flex min-h-0 flex-1 flex-col items-start gap-3 overflow-y-auto px-6 py-5 sm:justify-center sm:gap-4 sm:px-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => go(item.href)}
                  className="group flex items-baseline gap-3 sm:gap-4"
                >
                  <span className="font-display text-[10px] uppercase tracking-[0.3em] text-ash">
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl font-light uppercase tracking-wide text-silver transition-colors group-hover:text-ink min-[380px]:text-3xl sm:text-4xl">
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <div className="flex shrink-0 flex-col gap-3 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] min-[430px]:flex-row sm:px-8 sm:pb-10">
              <a href={links.dikidi} target="_blank" rel="noreferrer" className="btn-light justify-center px-6 py-3.5 sm:px-7">
                Записаться онлайн
              </a>
              <a href={links.telegram} target="_blank" rel="noreferrer" className="btn-ghost justify-center px-6 py-3.5 sm:px-7">
                Telegram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
