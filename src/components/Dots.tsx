'use client';

import { useEffect, useRef } from 'react';

const COLS = 20, ROWS = 15, ODD = 8 * COLS + 13;
const spot = (n: number) => [29 + (n % COLS) * 18, 24 + Math.floor(n / COLS) * 18] as const;
const beside = (n: number) => Math.abs((n % COLS) - (ODD % COLS)) < 2 && Math.abs(Math.floor(n / COLS) - Math.floor(ODD / COLS)) < 2;
// Fixed pseudo-random sizes, so server and browser draw the same picture
const size = (n: number) => (beside(n) ? 1.6 : 1.5 + (((n * 7919) % 97) / 97) ** 2 * 4.2);
const dots = Array.from({ length: COLS * ROWS }, (_, n) => n).filter((n) => n !== ODD);

/** FraudEx: hundreds of ordinary transactions and one that isn't. Dots shrink from the pointer; the odd one doesn't. */
export function Dots() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = svg.current!, all = [...el.querySelectorAll<SVGCircleElement>('[data-dot]')], now = dots.map(size);
    let at: [number, number] | null = null, raf = 0;
    const step = () => {
      let moving = false;
      dots.forEach((n, i) => {
        const [x, y] = spot(n), far = at ? Math.hypot(x - at[0], y - at[1]) : 999, goal = size(n) * (1 - 0.82 * Math.exp(-((far / 52) ** 2)));
        const d = goal - now[i]; if (Math.abs(d) < 0.01) return;
        now[i] += d * 0.16; moving = true; all[i].setAttribute('r', now[i].toFixed(2));
      });
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(step); };
    const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); at = [((e.clientX - b.left) / b.width) * 400, ((e.clientY - b.top) / b.height) * 300]; go(); };
    const leave = () => { at = null; go(); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave); el.addEventListener('pointercancel', leave);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); el.removeEventListener('pointercancel', leave); };
  }, []);
  const [ox, oy] = spot(ODD);
  return (
    <svg ref={svg} viewBox="0 0 400 300" role="img" aria-label="Rows of small dots, with one marked in blue" className="block aspect-4/3 w-full rounded-[10px] bg-field">
      {dots.map((n) => <circle key={n} data-dot cx={spot(n)[0]} cy={spot(n)[1]} r={size(n).toFixed(2)} className="fill-ink/70" />)}
      <g className="text-pen"><circle cx={ox} cy={oy} r="6.2" fill="currentColor" /><circle cx={ox} cy={oy} r="13" fill="none" stroke="currentColor" strokeWidth="1.2" /></g>
    </svg>
  );
}
