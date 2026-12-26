'use client';

import Image from 'next/image';
import { useRef } from 'react';

/** A link that shows the site it leads to, in the margin on wide screens, else beside the pointer. Mouse only; the link works the same without it. */
export function Peek({ href, shot, children }: { href: string; shot: string; children: React.ReactNode }) {
  const card = useRef<HTMLSpanElement>(null);
  const place = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !card.current) return;
    const w = 340, h = 213, edge = innerWidth - w - 16, x = innerWidth >= 1180 ? Math.min(edge, innerWidth / 2 + 390) : Math.min(e.clientX + 24, edge), y = Math.max(16, Math.min(e.clientY - h / 2, innerHeight - h - 16));
    card.current.style.translate = `${x}px ${y}px`;
    card.current.dataset.on = '';
  };
  return (
    <>
      <a href={href} onPointerEnter={place} onPointerMove={place} onPointerLeave={() => { delete card.current?.dataset.on; }}>{children}</a>
      <span ref={card} aria-hidden className="pointer-events-none fixed top-0 left-0 z-10 block w-[340px] scale-[0.97] overflow-hidden rounded-md opacity-0 shadow-[0_18px_50px_-12px_#0006] ring-1 ring-black/10 transition-[opacity,scale] duration-200 ease-out data-on:scale-100 data-on:opacity-100 motion-reduce:transition-none dark:ring-white/15">
        <Image src={`/shots/${shot}.webp`} alt="" width={1440} height={900} sizes="340px" className="block w-full" />
      </span>
    </>
  );
}
