"use client";
import { useEffect, useRef, useState } from "react";
import { teams } from "../data/teams";

const INTERVAL = 3500;

// All team cards are shown open and flat. The highlight moves from card to card automatically;
// on narrow screens the strip also scrolls to keep the highlighted card centred.
export default function TeamsCarousel() {
  const [active, setActive] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const n = teams.length;
  const go = (i: number) => setActive(((i % n) + n) % n); // wraps around

  // auto-advance; any manual change restarts the timer
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % n), INTERVAL);
    return () => clearTimeout(id);
  }, [active, n]);

  // keep the highlighted card centred when the strip is wider than the screen
  useEffect(() => {
    const box = scroller.current;
    const card = cards.current[active];
    if (!box || !card) return;
    box.scrollTo({ left: card.offsetLeft - (box.clientWidth - card.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div
      className="relative outline-none"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(active - 1);
        if (e.key === "ArrowRight") go(active + 1);
      }}
      aria-roledescription="carousel"
      aria-label="Teams"
    >
      <div ref={scroller} className="relative overflow-x-auto px-4 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-6 w-max mx-auto items-stretch [perspective:1600px]">
          {teams.map((t, i) => {
            const on = i === active;
            const d = i - active;
            const tilt = Math.max(-24, Math.min(24, -d * 12)); // side cards turn slightly toward the centre
            return (
              <article
                key={t.name}
                ref={(el) => { cards.current[i] = el; }}
                onClick={() => go(i)}
                aria-current={on}
                style={{ transform: `rotateY(${tilt}deg) scale(${on ? 1.05 : 0.97})`, zIndex: on ? 10 : 1 }}
                className={`w-80 xl:w-[22rem] shrink-0 rounded-3xl bg-gradient-to-b ${t.tint} p-8 cursor-pointer transition-all duration-500 ease-out ${
                  on ? "shadow-2xl" : "shadow-xl"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-script text-6xl leading-none text-maroon">{t.name}</h3>
                  <span className="text-4xl" aria-hidden>{t.emoji}</span>
                </div>
                <p className="text-base mt-2 mb-5 text-black/60">{t.members.length} members</p>
                <ol className="space-y-2.5 text-xl text-black">
                  {t.members.map((m, k) => (
                    <li key={m} className="flex gap-2 leading-tight">
                      <span className="w-6 text-right text-maroon">{k + 1}.</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button aria-label="Previous team" onClick={() => go(active - 1)}
          className="w-10 h-10 rounded-full bg-white text-maroon text-xl cursor-pointer shadow hover:shadow-md">‹</button>
        <div className="flex gap-2">
          {teams.map((t, i) => (
            <button key={t.name} aria-label={`Show ${t.name}`} onClick={() => go(i)}
              className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-colors ${i === active ? "bg-maroon" : "bg-black/25"}`} />
          ))}
        </div>
        <button aria-label="Next team" onClick={() => go(active + 1)}
          className="w-10 h-10 rounded-full bg-white text-maroon text-xl cursor-pointer shadow hover:shadow-md">›</button>
      </div>
    </div>
  );
}
