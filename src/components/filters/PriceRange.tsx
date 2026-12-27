"use client";

import { useEffect, useRef, useState } from "react";

// Günlük fiyat için iki uçlu kaydırma çubuğu. Uçlarda kalan değer forma gönderilmez (filtre yok sayılır).
export function PriceRange({ lo, hi, step = 50, defaultMin, defaultMax, symbol = "€", locale, label, note }: { lo: number; hi: number; step?: number; defaultMin?: number; defaultMax?: number; symbol?: string; locale: string; label: string; note?: string }) {
  const clamp = (x: number) => Math.min(hi, Math.max(lo, x));
  const [a, setA] = useState(clamp(defaultMin ?? lo));
  const [b, setB] = useState(clamp(defaultMax ?? hi));
  const ref = useRef<HTMLInputElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    ref.current?.dispatchEvent(new Event("change", { bubbles: true }));
  }, [a, b]);
  const fmt = (n: number) => `${symbol}${n.toLocaleString(locale)}`;
  const pct = (x: number) => ((x - lo) / Math.max(1, hi - lo)) * 100;
  const thumb = "pointer-events-none absolute inset-x-0 top-1/2 h-6 w-full -translate-y-1/2 appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-navy [&::-moz-range-thumb]:shadow [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-navy [&::-webkit-slider-thumb]:shadow";
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-navy/50">{label}</p>
        <p className="text-sm font-semibold tabular-nums text-navy">{fmt(a)} – {fmt(b)}{b >= hi ? "+" : ""}</p>
      </div>
      <input ref={ref} type="hidden" name="min" value={a} disabled={a <= lo} />
      <input type="hidden" name="max" value={b} disabled={b >= hi} />
      <div className="relative mt-3 h-6">
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-navy/10" />
        <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-turquoise" style={{ left: `${pct(a)}%`, right: `${100 - pct(b)}%` }} />
        <input type="range" aria-label={`${label} min`} min={lo} max={hi} step={step} value={a} onChange={(e) => setA(Math.min(Number(e.target.value), b - step))} className={thumb} />
        <input type="range" aria-label={`${label} max`} min={lo} max={hi} step={step} value={b} onChange={(e) => setB(Math.max(Number(e.target.value), a + step))} className={thumb} />
      </div>
      {note && <p className="mt-2 text-xs leading-relaxed text-navy/45">{note}</p>}
    </div>
  );
}
