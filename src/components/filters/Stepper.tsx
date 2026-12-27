"use client";

import { useEffect, useRef, useState } from "react";

// +/− sayaç (misafir, kabin). 0 "fark etmez" demektir; o zaman alan forma gönderilmez.
export function Stepper({ name, label, defaultValue = 0, max = 30, anyLabel, icon, less, more }: { name: string; label: string; defaultValue?: number; max?: number; anyLabel: string; icon?: React.ReactNode; less: string; more: string }) {
  const [v, setV] = useState(defaultValue);
  const ref = useRef<HTMLInputElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    ref.current?.dispatchEvent(new Event("change", { bubbles: true })); // canlı sonuç sayısı için
  }, [v]);
  const btn = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg font-semibold text-navy ring-1 ring-navy/10 transition hover:ring-turquoise/60 disabled:opacity-35";
  return (
    <div className="flex h-[46px] items-center justify-between gap-2 rounded-xl border border-navy/10 bg-mist pl-3.5 pr-1.5" role="group" aria-label={label}>
      <input ref={ref} type="hidden" name={name} value={v || ""} disabled={!v} />
      <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-navy">
        {icon}
        <span className="truncate tabular-nums" aria-live="polite">{v ? `${v}+` : anyLabel}</span>
      </span>
      <span className="flex items-center gap-1.5">
        <button type="button" aria-label={less} disabled={v <= 0} onClick={() => setV((x) => Math.max(0, x - 1))} className={btn}>−</button>
        <button type="button" aria-label={more} disabled={v >= max} onClick={() => setV((x) => Math.min(max, x + 1))} className={btn}>+</button>
      </span>
    </div>
  );
}
