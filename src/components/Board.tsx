'use client';

import { useEffect, useRef, useState } from 'react';

type Point = [number, number];
type Stroke = { mine: boolean; points: Point[] };

/** Jay's side of the board: a loose looping line, in fractions of the board's size. */
const loop: Point[] = Array.from({ length: 150 }, (_, i) => {
  const t = i / 149, a = t * Math.PI * 2 * 3.5 - 1.2;
  return [0.17 + t * 0.62 + Math.cos(a) * 0.075, 0.6 - t * 0.16 + Math.sin(a) * 0.17 * (0.55 + t * 0.6)];
});

/** A small working whiteboard. Jay draws in blue; the visitor draws in black. */
export function Board() {
  const canvas = useRef<HTMLCanvasElement>(null), cursor = useRef<HTMLDivElement>(null);
  const strokes = useRef<Stroke[]>([]), paint = useRef(() => {});
  const [used, setUsed] = useState(false);

  useEffect(() => {
    const el = canvas.current!, c = el.getContext('2d')!;
    let raf = 0;
    paint.current = () => {
      const { width: w, height: h } = el.getBoundingClientRect(), r = devicePixelRatio || 1;
      if (el.width !== Math.round(w * r)) { el.width = Math.round(w * r); el.height = Math.round(h * r); }
      const css = getComputedStyle(el);
      c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, h); c.lineCap = c.lineJoin = 'round'; c.lineWidth = Math.max(2.5, w / 130);
      for (const s of strokes.current) {
        const p = s.points.map(([x, y]) => [x * w, y * h]);
        c.strokeStyle = css.getPropertyValue(s.mine ? '--ink' : '--pen'); c.beginPath(); c.moveTo(p[0][0], p[0][1]);
        for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
        c.lineTo(p[p.length - 1][0], p[p.length - 1][1]); c.stroke();
      }
    };
    const jay: Stroke = { mine: false, points: [loop[0]] };
    const at = (n: number) => { jay.points = loop.slice(0, n + 1); const [x, y] = loop[n]; Object.assign(cursor.current!.style, { left: `${x * 100}%`, top: `${y * 100}%`, opacity: '1' }); paint.current(); };
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect(); strokes.current.push(jay);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return at(loop.length - 1);
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, Math.max(0, (t - t0) / 3600)); at(Math.round((k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2) * (loop.length - 1))); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.45 });
    seen.observe(el);
    const sized = new ResizeObserver(() => paint.current()); sized.observe(el);
    const theme = matchMedia('(prefers-color-scheme: dark)'), again = () => paint.current(); theme.addEventListener('change', again);
    return () => { cancelAnimationFrame(raf); seen.disconnect(); sized.disconnect(); theme.removeEventListener('change', again); strokes.current = []; };
  }, []);

  const spot = (e: React.PointerEvent): Point => { const b = canvas.current!.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
  const live = useRef<Stroke | null>(null);
  return (
    <div className="relative aspect-4/3 overflow-hidden rounded-[10px] bg-field bg-[radial-gradient(var(--dot)_1px,transparent_1px)] bg-[size:18px_18px]">
      <canvas ref={canvas} aria-label="A small whiteboard you can draw on" role="img" className="absolute inset-0 size-full cursor-crosshair touch-pan-y"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); live.current = { mine: true, points: [spot(e)] }; strokes.current.push(live.current); setUsed(true); paint.current(); }}
        onPointerMove={(e) => { if (live.current) { live.current.points.push(spot(e)); paint.current(); } }}
        onPointerUp={() => { live.current = null; }} onPointerCancel={() => { live.current = null; }} />
      <div ref={cursor} aria-hidden className="pointer-events-none absolute text-pen opacity-0">
        <svg width="17" height="19" viewBox="0 0 17 19" className="block"><path d="M1 1l5 16 3-6.6L15.5 8z" fill="currentColor" stroke="var(--field)" strokeWidth="1.5" strokeLinejoin="round" /></svg>
        <span className="ml-3 block w-fit rounded-[5px] bg-pen px-1.5 py-0.5 text-[12px] leading-tight font-medium text-page">Jay</span>
      </div>
      {used
        ? <button type="button" onClick={() => { strokes.current = strokes.current.filter((s) => !s.mine); setUsed(false); paint.current(); }} className="absolute right-2 bottom-1.5 cursor-pointer p-2 text-[14px] text-soft hover:text-ink">Clear mine</button>
        : <p className="pointer-events-none absolute right-4 bottom-3.5 text-[14px] text-soft">Draw with me</p>}
    </div>
  );
}
