"use client";
import { useEffect, useState } from "react";

type Flake = { left: number; size: number; fall: number; sway: number; delay: number; opacity: number; star: boolean; drift: number };

export default function Snow({ count = 60 }: { count?: number }) {
  const [flakes, setFlakes] = useState<Flake[]>([]);

  useEffect(() => {
    // Random values are generated after mount to avoid server/client hydration mismatch.
    const n = window.matchMedia("(max-width: 639px)").matches ? Math.min(count, 18) : count; // lighter snow on phones
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFlakes(
      Array.from({ length: n }, () => {
        const size = rnd(13, 26); // large enough to read as a snowflake, not a blob
        return {
          left: rnd(0, 100),
          size,
          fall: rnd(9, 20) + size * 0.3, // bigger flakes fall a bit slower (feels closer)
          sway: rnd(3, 6),
          delay: -rnd(0, 20),
          opacity: rnd(0.55, 1),
          star: true,
          drift: rnd(15, 45) * (Math.random() < 0.5 ? -1 : 1),
        };
      })
    );
  }, [count]);

  return (
    <div aria-hidden className="snow-layer">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snow-fall"
          style={{ left: `${f.left}%`, animationDuration: `${f.fall}s`, animationDelay: `${f.delay}s`, opacity: f.opacity }}
        >
          <span
            className="snow-sway"
            style={{ ["--drift" as string]: `${f.drift}px`, animationDuration: `${f.sway}s`, animationDelay: `${f.delay}s`, fontSize: f.size, width: f.star ? undefined : f.size, height: f.star ? undefined : f.size }}
          >
            {f.star ? "❄" : ""}
          </span>
        </span>
      ))}
    </div>
  );
}
