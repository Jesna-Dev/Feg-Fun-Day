"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

const SPEED = 130; // px per second

export default function RollingGift() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0;
    let dir = 1;
    let last = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); // clamp after tab switches
      last = now;
      const max = Math.max(0, window.innerWidth - el.offsetWidth);
      x += dir * SPEED * dt;
      if (x >= max) { x = max; dir = -1; }
      else if (x <= 0) { x = 0; dir = 1; }

      const radius = el.offsetWidth / 2;
      const rotation = (x / radius) * (180 / Math.PI); // rolls without slipping
      const hop = -Math.abs(Math.sin(x / 80)) * 12;       // little bounce as corners hit the floor
      el.style.transform = `translate3d(${x}px, ${hop}px, 0) rotate(${rotation}deg)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div aria-hidden className="fixed bottom-0 left-0 z-[44] pointer-events-none">
      <div ref={ref} className="w-28 h-28 sm:w-44 sm:h-44 lg:w-56 lg:h-56 will-change-transform drop-shadow-lg">
        <Image
          src="/3d-cartoon-yellow-green-gift-box-with-red-ribbon-isolated.png"
          alt=""
          width={448}
          height={448}
          sizes="(min-width: 1024px) 224px, (min-width: 640px) 176px, 112px"
          className="w-full h-full"
        />
      </div>
    </div>
  );
}
