"use client";

import { useEffect, useState, type CSSProperties } from "react";

const COLOURS = ["#F2C9D3", "#E8AEBD", "#F7EBD3", "#F2C9D3", "#F3E6C0", "#E8BE4F"];

type Petal = { x: string; s: string; c: string; dur: string; delay: string; drift: string };

/** Rose petals drifting down the hero. Generated after mount so server and client markup match. */
export default function Petals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 768 ? 9 : 18;
    setPetals(
      Array.from({ length: count }, (_, i) => {
        const dur = 11 + Math.random() * 9;
        return {
          x: (Math.random() * 100).toFixed(1) + "%",
          s: (9 + Math.random() * 9).toFixed(0) + "px",
          c: COLOURS[i % COLOURS.length],
          dur: dur.toFixed(1) + "s",
          delay: (-Math.random() * dur).toFixed(1) + "s",
          drift: ((Math.random() - 0.5) * 160).toFixed(0) + "px",
        };
      }),
    );
  }, []);

  if (!petals.length) return null;

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              "--x": p.x,
              "--s": p.s,
              "--c": p.c,
              "--dur": p.dur,
              "--delay": p.delay,
              "--drift": p.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
