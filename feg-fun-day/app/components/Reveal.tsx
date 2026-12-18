"use client";
import { useEffect, useRef, useState } from "react";

// Fades/slides its children in as they approach the viewport.
// Visibility lives in React state (not a manually-added class), so re-renders can never hide it again,
// and a safety timer guarantees content is never left invisible.
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    const show = () => setShown(true);
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) show(); },
      { threshold: 0, rootMargin: "0px 0px 25% 0px" } // starts a little BEFORE it scrolls into view
    );
    io.observe(el);

    // Safety net: if the observer never fires, reveal anyway.
    const safety = setTimeout(show, 4000);
    return () => { io.disconnect(); clearTimeout(safety); };
  }, [shown]);

  return <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`}>{children}</div>;
}
