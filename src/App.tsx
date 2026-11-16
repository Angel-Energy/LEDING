import { useEffect, useState } from "react";
import { initLenis, destroyLenis } from "./lib/lenis";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { About } from "./components/About";
import { Trust } from "./components/Trust";
import { Principles } from "./components/Principles";
import { Services } from "./components/Services";
import { AirTouch } from "./components/AirTouch";
import { InlineCta } from "./components/InlineCta";
import { PriceList } from "./components/PriceList";
import { Privacy } from "./components/Privacy";
import { Works } from "./components/Works";
import { BeforeAfter } from "./components/BeforeAfter";
import { CaseStories } from "./components/CaseStories";
import { FAQ } from "./components/FAQ";
import { TelegramFeed } from "./components/TelegramFeed";
import { Personas } from "./components/Personas";
import { QuoteBand, CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  const [route, setRoute] = useState<"home" | "privacy">(() =>
    window.location.hash === "#privacy" ? "privacy" : "home"
  );

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash === "#privacy" ? "privacy" : "home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    initLenis();
    return () => destroyLenis();
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-silver">
      {/* fine film grain over everything */}
      <div className="grain pointer-events-none fixed inset-0 z-[90]" aria-hidden />

      <Nav />

      <main>
        {route === "privacy" ? (
          <Privacy />
        ) : (
          <>
            <Hero />
            <Marquee />
            <About />
            <Trust />
            <Principles />
            <Services />
            <InlineCta sub="Напишите мне — потому что образ начинается с диагностики, а не с кресла." button="Записаться на консультацию">
              Представьте этот цвет <span className="italic text-mist">на себе</span>
            </InlineCta>
            <AirTouch />
            <PriceList />
            <Works />
            <BeforeAfter />
            <CaseStories />
            <TelegramFeed />
            <FAQ />
            <Personas />
            <QuoteBand />
            <CTA />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
