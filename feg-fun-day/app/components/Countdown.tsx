"use client";
import { useEffect, useState } from "react";

type When = { month?: number; day?: number; hour?: number }; // month is 0-based (11 = December)

// Next occurrence of the given date/time (defaults to Christmas Day, 00:00).
function target({ month = 11, day = 25, hour = 0 }: When) {
  const now = new Date();
  let t = new Date(now.getFullYear(), month, day, hour);
  if (t.getTime() < now.getTime()) t = new Date(now.getFullYear() + 1, month, day, hour);
  return t.getTime();
}

export default function Countdown({ month, day, hour }: When) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const t = target({ month, day, hour });
    const tick = () => setLeft(Math.max(0, t - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [month, day, hour]);
  const s = left === null ? null : Math.floor(left / 1000);
  const parts: [string, number | null][] = [
    ["Days", s === null ? null : Math.floor(s / 86400)],
    ["Hours", s === null ? null : Math.floor((s % 86400) / 3600)],
    ["Minutes", s === null ? null : Math.floor((s % 3600) / 60)],
    ["Seconds", s === null ? null : s % 60],
  ];
  return (
    <div className="flex gap-3 justify-center">
      {parts.map(([label, v]) => (
        <div key={label} className="w-20 h-16 sm:w-24 sm:h-20 bg-white text-maroon rounded-2xl flex flex-col items-center justify-center">
          <span className="text-xl sm:text-2xl font-semibold tabular-nums">{v ?? "--"}</span>
          <span className="text-xs sm:text-sm">{label}</span>
        </div>
      ))}
    </div>
  );
}
