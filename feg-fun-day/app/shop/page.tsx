import Countdown from "../components/Countdown";
import Snow from "../components/Snow";
import RollingGift from "../components/RollingGift";

const nav = ["Home", "Shop", "Contact Us", "Best Seller's", "On Sale"];

const perks = [
  { icon: "🚚", title: "Free Shipping", sub: "On all order over" },
  { icon: "$", title: "Join Risk Free", sub: "30 days refund" },
  { icon: "🤝", title: "Support 24/7", sub: "Online 24 hours" },
  { icon: "💳", title: "100% Safe", sub: "Secure shopping" },
];

const products = [
  { name: "Aliquam", price: 139, icon: "🍪" },
  { name: "Purus", price: 179, icon: "⛄" },
  { name: "Litora", price: 120, icon: "🎄" },
  { name: "Auctor", price: 99, icon: "🔔" },
  { name: "Nostras", price: 143, icon: "🎀" },
];

function ShopBtn({ className = "" }: { className?: string }) {
  return (
    <a href="#" className={`inline-block rounded-full px-5 py-1.5 text-sm font-semibold ${className}`}>
      SHOP NOW
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Snow />
      <RollingGift />
      <header className="flex items-center justify-between px-6 lg:px-16 py-4">
        <a href="#" className="font-script text-3xl text-xred leading-none">🎄 Christmas Shop</a>
        <nav className="hidden md:flex gap-6 text-xs font-semibold">
          {nav.map((n, i) => (
            <a key={n} href="#" className={i === 0 ? "text-xred" : "hover:text-xred"}>{n}</a>
          ))}
        </nav>
        <div className="flex gap-4 text-lg" aria-label="Account actions">
          <span>🔍</span><span>♡</span><span>👤</span><span>🛍</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 flex flex-col gap-5 pb-10">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-2xl shadow-lg min-h-[250px] sm:min-h-[250px] bg-gradient-to-r from-[#7a0a10] via-[#b3141f] to-[#8c0c14] flex items-center">
          <div className="relative z-10 px-8 sm:px-14 py-10">
            <p className="font-script text-3xl text-gold">Buy Now</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-white leading-tight my-2">
              Your Christmas<br />Gifts
            </h1>
            <ShopBtn className="bg-gold text-xred mt-2" />
          </div>
          <div className="absolute right-6 sm:right-24 bottom-0 text-[9rem] sm:text-[12rem] leading-none select-none" aria-hidden>🎅</div>
          <div className="absolute right-4 top-6 text-5xl opacity-60" aria-hidden>🎁</div>
        </section>

        {/* Perks */}
        <section className="rounded-2xl bg-gold px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {perks.map((p) => (
            <div key={p.title} className="flex items-center gap-3">
              <span className="text-3xl text-xred font-bold w-9 text-center">{p.icon}</span>
              <div>
                <p className="text-xs font-bold">{p.title}</p>
                <p className="text-[10px]">{p.sub}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Gift tags + countdown */}
        <section className="relative">
          <div className="rounded-2xl bg-gradient-to-br from-[#2b1a14] via-[#4a2a20] to-[#1c1410] text-center text-white pt-12 pb-36 px-4">
            <p className="font-script text-3xl text-gold">The Christmas Way!</p>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-6">Season&apos;s Best Gift Tags</h2>
            <Countdown />
          </div>
          <div className="relative -mt-28 mx-3 sm:mx-6 grid grid-cols-2 md:grid-cols-5 gap-3">
            {products.map((p) => (
              <article key={p.name} className="rounded-xl bg-white shadow-lg p-3 text-center">
                <div className="aspect-square rounded-lg bg-[#f6d3d8] flex items-center justify-center text-6xl">{p.icon}</div>
                <h3 className="text-xs mt-3">{p.name}</h3>
                <p className="text-xred text-xs my-1">${p.price}.00</p>
                <button className="rounded-full bg-xred text-white text-[11px] font-semibold px-5 py-1.5 hover:bg-red-800 cursor-pointer">Add to cart</button>
              </article>
            ))}
          </div>
        </section>

        {/* Promo banners */}
        <section className="grid md:grid-cols-2 gap-4 mt-10">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#c0151f] to-[#a30e17] text-white p-8 min-h-[165px]">
            <h3 className="text-2xl font-semibold">Christmas Trees</h3>
            <p className="text-xs mt-1 mb-4 max-w-[10rem]">Make This Christmas Extra Special!</p>
            <ShopBtn className="bg-white text-xred text-[10px] !py-1" />
            <span className="absolute right-4 bottom-0 text-8xl" aria-hidden>🎄</span>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#e0121c] to-[#f33a3a] text-white p-8 min-h-[165px]">
            <h3 className="text-2xl font-semibold">Gift &amp;Decoration</h3>
            <p className="text-xs mt-1 mb-4">Joyful Gifts for Every Heart!</p>
            <ShopBtn className="bg-white text-xred text-[10px] !py-1" />
            <span className="absolute right-4 bottom-2 text-7xl" aria-hidden>🎁</span>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-4">
          <div className="relative overflow-hidden rounded-xl bg-[#c4161f] text-white min-h-[210px] p-6 flex items-center justify-between">
            <span className="text-8xl" aria-hidden>🎅</span>
            <div className="text-right">
              <p className="text-xs font-bold tracking-widest">MERRY</p>
              <p className="text-4xl font-black">XMAS</p>
              <p className="font-script text-2xl text-gold -mt-1">Sale</p>
              <p className="text-[10px] my-1">UP TO 30% OFF</p>
              <span className="bg-white text-black text-[10px] font-bold px-3 py-1">BUY NOW</span>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-[#d8222b] text-white min-h-[210px] p-6 flex flex-col items-center justify-center text-center">
            <div className="bg-white text-black rounded p-3 text-[10px] max-w-[9rem] rotate-3 shadow-lg">
              Dear Santa!<br />This year, I&apos;ve tried to be good, I would ask for...
            </div>
            <span className="text-6xl mt-2" aria-hidden>🎅</span>
            <p className="font-script text-3xl">Merry Christmas</p>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-[#8a0c14] to-[#5d070c] min-h-[210px] flex items-center justify-center p-4">
            <div className="w-40 h-40 rounded-full bg-white text-center flex flex-col items-center justify-center ring-8 ring-xred">
              <p className="text-[8px] tracking-widest">SPECIAL OFFER</p>
              <p className="text-lg font-bold leading-tight">CHRISTMAS</p>
              <p className="font-script text-xl text-xred">Super Sale</p>
              <p className="text-[8px]">UP TO 50% OFF</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-xred text-white text-center text-xs py-5">
        © Christmas Shop. All rights reserved.
      </footer>
    </>
  );
}
