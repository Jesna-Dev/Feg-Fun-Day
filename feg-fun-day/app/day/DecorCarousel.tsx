"use client";
import { useState } from "react";

const pages = [
  [["🎄", "from-[#efe3cf] to-[#d9c3a0]"], ["🏠", "from-[#2b2b2b] to-[#6b4a2a]"], ["🪟", "from-[#1b1b1b] to-[#3b3b3b]"]],
  [["🕯️", "from-[#f1dfc7] to-[#c9a57a]"], ["🧦", "from-[#d8c3c3] to-[#a85b5b]"], ["🎁", "from-[#e9d6d6] to-[#b88a8a]"]],
];

export default function DecorCarousel() {
  const [p, setP] = useState(0);
  return (
    <div>
      <div className="grid grid-cols-3 gap-4 sm:gap-5">
        {pages[p].map(([icon, grad], i) => (
          <div key={`${p}-${i}`} className={`aspect-[4/5] rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center text-5xl sm:text-6xl`}>
            {icon}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-1.5 mt-4">
        {pages.map((_, i) => (
          <button key={i} aria-label={`Slide ${i + 1}`} onClick={() => setP(i)}
            className={`w-2 h-2 rounded-full border border-white cursor-pointer ${i === p ? "bg-white" : "bg-transparent"}`} />
        ))}
      </div>
    </div>
  );
}
