import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import Countdown from "./components/Countdown";
import Reveal from "./components/Reveal";
import { BUDGET_TEXT } from "./data/santa";
import Snow from "./components/Snow";
import RollingGift from "./components/RollingGift";
import TeamsCarousel from "./components/TeamsCarousel";
import Wishes from "./components/Wishes";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"] });

const nav: [string, string][] = [
  ["Teams", "#teams"], ["Secret Santa", "#santa-message"], ["Games", "#games"],
  ["Carols", "#carols"], ["Wishes", "#wishes"],
];

const carolRules: [string, string][] = [
  ["Song Selection", "Each team can choose any Christmas carol or Christmas-themed song."],
  ["Song Marks", "Marks will be awarded for song selection, vocal performance, and overall coordination."],
  ["Team Coordination", "All team members should participate and maintain good synchronization."],
  ["Performance Time", "Each team will be given a maximum of 3 minutes."],
  ["Creativity", "Teams are encouraged to include creative elements, actions, and simple choreography."],
  ["Presentation", "Confidence, stage presence, and audience engagement will be considered."],
  ["Time Limit", "Performances exceeding 3 minutes may result in mark deductions."],
  ["Fair Play", "All teams must maintain discipline and respect other performers."],
];

const judging = [
  "Song Selection & Musicality",
  "Singing & Voice Quality",
  "Team Coordination & Synchronization",
  "Creativity & Presentation",
  "Overall Performance",
];

const IMG = {
  santa: "/premium-quality-images-marry-christmas-2025.jpg",
  garland: "/festive-christmas-decor-vibrant-red-background.jpg",
  baubles: "/many-christmas-balls-snow-with-bokeh-background.jpg",
  gifts: "/bottom-view-xmas-gifts-tied-with-red-ribbon-xmas-tree-branch-dark-red-background.jpg",
};

function Photo({ src, alt, className = "", sizes, position = "center", zoom = 1 }: { src: string; alt: string; className?: string; sizes: string; position?: string; zoom?: number }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position, transform: zoom !== 1 ? `scale(${zoom})` : undefined }} />
    </div>
  );
}

const Flake = ({ className }: { className: string }) => (
  <span aria-hidden className={`absolute text-gray-200 select-none pointer-events-none ${className}`}>❄</span>
);

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-script text-center text-5xl sm:text-6xl leading-tight text-maroon">{children}</h2>;
}

export default function Home() {
  return (
    <div className={`${serif.className} bg-white min-h-screen text-maroon text-lg [font-variant-numeric:lining-nums]`}>
      <Snow />
      <RollingGift />
      <div className="relative w-full bg-white overflow-hidden min-h-screen px-5 sm:px-14 lg:px-24 pb-8">
        <Flake className="text-[9rem] -top-6 left-40" />
        <Flake className="text-[6rem] top-[30rem] -right-4" />
        <Flake className="text-[8rem] top-[75rem] -left-6" />
        <Flake className="text-[8rem] top-[150rem] -right-4" />

        {/* Hero */}
        <section className="relative -mx-5 sm:-mx-14 lg:-mx-24 h-screen min-h-[640px] bg-maroon text-white overflow-hidden">
          {/* decorative orbit arcs + snow dots */}
          <svg aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 700" preserveAspectRatio="none" fill="none">
            <path className="hero-arc" pathLength="1" vectorEffect="non-scaling-stroke" d="M120 700 C 200 400, 380 330, 500 330" stroke="white" strokeOpacity=".35" strokeWidth="1" />
            <path className="hero-arc" pathLength="1" vectorEffect="non-scaling-stroke" d="M880 700 C 800 400, 620 330, 500 330" stroke="white" strokeOpacity=".35" strokeWidth="1" />
          </svg>

          <header className="hero-header relative z-20 flex items-center justify-between px-5 sm:px-14 lg:px-24 pt-8 text-sm">
            <a href="#" className="text-3xl font-script leading-none">FegNova</a>
            <nav className="hidden lg:flex gap-8 text-lg">
              {nav.map(([n, h]) => <a key={h} href={h} className="hover:underline">{n}</a>)}
            </nav>
          </header>

          {/* title sits behind Santa */}
          <h1 className="hero-title absolute inset-x-0 top-[13vh] z-0 font-script text-center leading-[0.9] text-[14vw] sm:text-[13vw] lg:text-[min(11rem,19vh*1.6)] [-webkit-text-stroke:2px_white] pointer-events-none">
            Happy Christmas
          </h1>

          {/* Santa is anchored to the bottom of the viewport and clipped by the hero's edge */}
          <div className="absolute bottom-[-9vh] left-1/2 -translate-x-1/2 z-10 h-[min(88vh,125vw)] aspect-[1212/1298]">
            <div className="hero-santa absolute inset-0">
              <Image src="/santa-character.png" alt="Smiling cartoon Santa Claus with glasses" fill priority sizes="(min-width: 1024px) 900px, 125vw" className="hero-float object-contain object-bottom drop-shadow-2xl" />
            </div>
          </div>

          <a href="#santa-message" className="hero-cta absolute z-30 bottom-[7vh] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white text-maroon text-xl font-semibold px-12 py-3.5 shadow-xl hover:scale-105 transition-transform">
            Create Secret Santa
          </a>
        </section>

        {/* Countdown */}
        <section className="relative mt-8 rounded-3xl bg-mist px-6 py-8 text-center">
          <Reveal>
          <p className="font-script text-4xl mb-1">Christmas Celebration · December 23rd</p>
          <p className="text-sm mb-6">Afternoon, 2:00 PM · count down with us</p>
          <Countdown month={11} day={23} hour={14} />
        </Reveal>
        </section>

        {/* Teams */}
        <section id="teams" className="relative mt-10 scroll-mt-10">
          <Reveal>
          <Heading>Our Teams</Heading>
          <div className="mt-5"><TeamsCarousel /></div>
        </Reveal>
        </section>

        {/* Secret Santa announcement */}
        <section id="santa-message" className="relative mt-10 scroll-mt-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-maroon text-white grid md:grid-cols-[1.3fr_1fr] items-center">
              <div className="text-center px-6 sm:px-10 py-12">
                <p className="text-sm tracking-widest">SECRET SANTA GIFT</p>
                <p className="text-6xl sm:text-8xl font-semibold leading-tight my-3">{BUDGET_TEXT}</p>
                <p className="text-xl">Keep every gift within this budget.</p>
                <div className="mx-auto mt-6 max-w-xl rounded-2xl bg-white/15 px-6 py-5">
                  <p className="font-script text-4xl">Shh… keep it a secret!</p>
                  <p className="text-base mt-2">Don&apos;t tell anyone who you drew. Your Secret Santa stays secret until the gift is opened.</p>
                </div>
              </div>
              <div className="relative h-80 md:h-full md:min-h-[28rem]">
                <Image src="/santa-shush.png" alt="Santa Claus with a finger to his lips, asking you to keep the secret" fill sizes="(min-width: 768px) 420px, 100vw" className="object-contain object-bottom" />
              </div>
            </div>
          </Reveal>
        </section>

        {/* Games (kept as a surprise) */}
        <section id="games" className="relative mt-10 scroll-mt-10">
          <Reveal>
          <Heading>Games</Heading>
          <div className="mt-5 rounded-3xl bg-mist text-center px-6 py-10 sm:py-12">
            <div className="relative mx-auto w-32 h-32 sm:w-40 sm:h-40 surprise-wobble">
              <Image src="/3d-cartoon-yellow-green-gift-box-with-red-ribbon-isolated.png" alt="A wrapped surprise gift" fill sizes="160px" className="object-contain drop-shadow-xl" />
            </div>
            <p className="font-script text-5xl sm:text-6xl mt-4">It&apos;s a surprise!</p>
            <p className="text-xl mt-2 max-w-xl mx-auto text-black">Our games are a secret until the big day. Get ready for laughs, teamwork and prizes. No peeking!</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3" aria-label="Eight mystery games">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="surprise-card w-20 sm:w-24 aspect-[3/4] rounded-2xl bg-maroon text-white flex flex-col items-center justify-center shadow-md" style={{ animationDelay: `${i * 0.25}s` }}>
                  <span className="font-script text-5xl leading-none">?</span>
                  <span className="text-xs mt-2 opacity-90">Game {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        </section>

        {/* Carols */}
        <section id="carols" className="relative mt-10 scroll-mt-10">
          <Reveal>
          <div className="rounded-3xl bg-maroon text-white p-6 sm:p-9">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className="font-script text-5xl sm:text-6xl leading-tight">Christmas Carol Competition</h3>
                <p className="font-script text-3xl sm:text-4xl mt-1">Rules &amp; Guidelines</p>
                <p className="inline-block mt-4 rounded-full bg-white text-maroon px-5 py-1.5 text-lg font-semibold">🎤 Pick any song you like!</p>
              </div>
            </div>

            <div className="mt-8 grid lg:grid-cols-[1.5fr_1fr] gap-5">
              <ol className="rounded-2xl bg-white/10 p-5 sm:p-6 space-y-3">
                {carolRules.map(([lead, text], i) => (
                  <li key={lead} className="flex gap-3 leading-snug">
                    <span className="w-7 h-7 shrink-0 rounded-full bg-white text-maroon text-base font-semibold flex items-center justify-center">{i + 1}</span>
                    <span><b>{lead}:</b> {text}</span>
                  </li>
                ))}
              </ol>

              <div className="grid gap-5 content-start">
                <div className="rounded-2xl bg-white/10 p-5 sm:p-6">
                  <h4 className="font-script text-4xl mb-2">Judging Criteria</h4>
                  <ul className="space-y-2">
                    {judging.map((j) => (
                      <li key={j} className="flex gap-2 leading-snug"><span aria-hidden>🎄</span><span>{j}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-white text-maroon text-center p-5">
                  <p className="text-sm tracking-widest">MAXIMUM PERFORMANCE DURATION</p>
                  <p className="text-5xl font-semibold my-1">3 Minutes</p>
                  <p className="text-lg">per team</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        </section>

        {/* Wishes */}
        <section id="wishes" className="relative mt-10 scroll-mt-10">
          <Reveal>
          <Heading>Wishes Wall</Heading>
          <div className="mt-5"><Wishes /></div>
        </Reveal>
        </section>

        <div className="mt-8 flex justify-center gap-2" aria-hidden>
          <span className="w-3.5 h-3.5 rounded-full bg-[#e0e0e0]" />
          <span className="w-3.5 h-3.5 rounded-full bg-maroon" />
          <span className="w-3.5 h-3.5 rounded-full bg-black" />
        </div>
        <p className="text-center text-sm mt-4">Merry Christmas to all.</p>
        <p className="text-center text-sm mt-2 opacity-80">Program conducted by the team: Jesna Elizabeth, Akshay, Arjun, Ankith</p>
      </div>
    </div>
  );
}
