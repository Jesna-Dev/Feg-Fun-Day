import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import Link from "next/link";
import DecorCarousel from "./DecorCarousel";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = { title: "Christmas Day", description: "Our Christmas Day" };

const nav = ["Home", "About Us", "Gallery", "Blog", "Contact"];
const memories = [
  { t: "First Christmas", d: "25.12.24", icon: "🧑‍🎄", g: "from-[#e7d9d0] to-[#a55a5a]" },
  { t: "Together", d: "25.12.25", icon: "🎅", g: "from-[#efe6dc] to-[#8f3a3a]" },
];
const people = [
  { n: "Host One", h: "@hostone" },
  { n: "Host Two", h: "@hosttwo" },
];
const playlist = [
  ["Winter Ahead", "3:54"], ["Snow Flower", "3:49"], ["White Christmas", "2:53"], ["Christmas Love", "3:17"],
];

const Flake = ({ className }: { className: string }) => (
  <span aria-hidden className={`absolute text-gray-200 select-none pointer-events-none ${className}`}>❄</span>
);

export default function Day() {
  return (
    <div className={`${serif.className} bg-[#d4d4d4] min-h-screen text-maroon`}>
      <div className="relative mx-auto max-w-[900px] bg-white overflow-hidden min-h-screen px-6 sm:px-14 pb-16">
        <Flake className="text-[9rem] -top-6 left-40" />
        <Flake className="text-[6rem] top-[28rem] -right-4" />
        <Flake className="text-[8rem] top-[62rem] right-0" />

        <header className="relative flex justify-between items-center pt-10 text-sm">
          <nav className="flex gap-6 sm:gap-12">{nav.map((n) => <a key={n} href="#" className="hover:underline">{n}</a>)}</nav>
          <div className="flex gap-6"><a href="#">Pinterest</a><a href="#">Instagram</a></div>
        </header>

        <section className="relative mt-16 rounded-3xl bg-[#e6e6e6] px-8 sm:px-14 py-14 flex items-center justify-between overflow-hidden">
          <div>
            <h1 className="text-3xl">Christmas Day</h1>
            <p className="text-sm">December 25th</p>
            <a href="#memories" className="inline-block mt-8 bg-white text-black text-xs rounded-full px-14 py-2">Continue</a>
          </div>
          <div className="text-[7rem] sm:text-[9rem] leading-none" aria-hidden>🌲</div>
        </section>

        <section id="memories" className="relative mt-20 scroll-mt-10">
          <h2 className="text-center text-2xl leading-tight">Our First<br />Christmas Together</h2>
          <div className="mt-14 flex flex-wrap items-center gap-6 sm:gap-8">
            {memories.map((m) => (
              <figure key={m.t} className="w-40 sm:w-[150px] rounded-2xl bg-[#e6e6e6] overflow-hidden shadow-sm">
                <div className={`h-40 sm:h-[135px] bg-gradient-to-br ${m.g} flex items-center justify-center text-6xl`}>{m.icon}</div>
                <figcaption className="text-center py-3 text-sm">{m.t}<span className="block text-[11px] text-black">{m.d}</span></figcaption>
              </figure>
            ))}
            <ul className="sm:ml-auto sm:mr-6 space-y-4 text-xs">
              {people.map((p) => (
                <li key={p.h} className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#e6e6e6] border border-maroon flex items-center justify-center">🎅</span>
                  <span className="text-black">{p.n}<span className="block text-gray-400">{p.h}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative mt-20 sm:-mr-14 -mr-6 grid sm:grid-cols-[1fr_2fr] items-center">
          <div className="text-center text-xs py-8">
            <div className="text-8xl text-gray-300 leading-none">❄</div>
            <p className="mt-2">Merry Christmas<br />to all.</p>
          </div>
          <div className="bg-maroon text-white text-center py-6 px-6 sm:px-8">
            <h3 className="text-sm mb-4">Home Decor</h3>
            <DecorCarousel />
          </div>
        </section>

        <div className="mt-16 ml-16 flex gap-2" aria-hidden>
          <span className="w-3.5 h-3.5 rounded-full bg-[#e0e0e0]" />
          <span className="w-3.5 h-3.5 rounded-full bg-maroon" />
          <span className="w-3.5 h-3.5 rounded-full bg-black" />
        </div>

        <section className="relative mt-10">
          <div className="rounded-3xl bg-[#e6e6e6] pt-10 px-6 sm:px-9 pb-10 relative">
            <div className="grid sm:grid-cols-[1fr_220px] gap-6">
              <div>
                <h3 className="tracking-wide mb-5">PLAYLIST FOR<br />TODAY</h3>
                <ul className="text-sm text-black space-y-3 sm:max-w-[190px]">
                  {playlist.map(([t, d]) => (
                    <li key={t} className="flex justify-between"><span>{t}</span><span>{d}</span></li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-3 sm:-mt-24 sm:justify-end">
                <div className="w-24 sm:w-[95px] h-48 sm:h-[200px] rounded-[2rem] bg-gradient-to-b from-[#f0d9c0] to-[#c99f78] flex items-center justify-center text-5xl">🍪</div>
                <div className="w-24 sm:w-[95px] h-48 sm:h-[200px] rounded-[2rem] bg-gradient-to-b from-[#d9b79a] to-[#8a5a3a] flex items-center justify-center text-5xl">🏠</div>
              </div>
            </div>
            <div className="mt-10 grid sm:grid-cols-[1fr_2fr] items-center gap-6">
              <h3 className="text-2xl text-center leading-tight">Tonight&apos;s<br />Dinner</h3>
              <div className="h-28 rounded-2xl bg-gradient-to-br from-[#e8d6c0] via-[#a56b4a] to-[#3b2a22] flex items-center justify-center text-5xl gap-3" aria-hidden>🍗🥗🕯️</div>
            </div>
          </div>
        </section>

        <p className="text-center text-xs mt-10"><Link href="/" className="underline">← Back to the celebration</Link></p>
      </div>
    </div>
  );
}
