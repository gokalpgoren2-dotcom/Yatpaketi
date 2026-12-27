"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { filterBoats, filtersFrom, type Boat, type SP } from "@/lib/data";

type Labels = { open: string; title: string; close: string; clear: string; show: string }; // show: "{n} yatı göster" gibi; {n} yerine sonuç sayısı gelir

// Yat listesinin filtre alanı. Bilgisayarda form olduğu gibi görünür; telefonda "Filtreler" düğmesinin arkasına
// toplanır ve tam ekran panelde açılır. Altta sabit "Temizle" ve seçime göre canlı değişen "X yatı göster" düğmesi vardır.
export function FilterShell({ boats, initialCount, activeCount, clearHref, labels, children }: { boats: Boat[]; initialCount: number; activeCount: number; clearHref: string; labels: Labels; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(initialCount);
  const root = useRef<HTMLDivElement>(null);

  const recount = useCallback(() => {
    const form = root.current?.querySelector("form");
    if (!form) return;
    const sp: SP = {};
    for (const [k, v] of new FormData(form).entries()) {
      if (typeof v !== "string" || v === "") continue;
      const cur = sp[k];
      sp[k] = cur === undefined ? v : Array.isArray(cur) ? [...cur, v] : [cur, v];
    }
    const n = filterBoats(boats, filtersFrom(sp)).length;
    setCount(n);
    root.current?.querySelectorAll<HTMLElement>("[data-live-count]").forEach((el) => { el.textContent = String(n); });
  }, [boats]);

  useEffect(() => {
    const form = root.current?.querySelector("form");
    if (!form) return;
    form.addEventListener("input", recount);
    form.addEventListener("change", recount);
    return () => { form.removeEventListener("input", recount); form.removeEventListener("change", recount); };
  }, [recount]);

  useEffect(() => {
    if (!open) return;
    root.current?.querySelectorAll("details").forEach((d) => { d.open = true; }); // panelde her şey açık görünsün
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const submit = () => {
    root.current?.querySelector("form")?.requestSubmit();
  };

  return (
    <div ref={root}>
      {/* Telefon: filtre düğmesi */}
      <button type="button" onClick={() => setOpen(true)} className="flex w-full items-center gap-3 rounded-2xl bg-white px-5 py-4 text-left shadow-xl shadow-navy/10 ring-1 ring-navy/5 lg:hidden" aria-haspopup="dialog" aria-expanded={open}>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-turquoise/15 text-turquoise-dark">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4" /></svg>
        </span>
        <span className="flex-1 text-base font-semibold text-navy">{labels.open}</span>
        {activeCount > 0 && <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white">{activeCount}</span>}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="text-navy/40"><path d="M9 6l6 6-6 6" /></svg>
      </button>

      {/* Panel (telefonda tam ekran) / form (bilgisayarda yerinde) */}
      <div
        role={open ? "dialog" : undefined}
        aria-modal={open || undefined}
        aria-label={labels.title}
        className={open ? "fixed inset-0 z-[95] flex flex-col bg-white lg:static lg:z-auto lg:block lg:bg-transparent" : "hidden lg:block"}
      >
        <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] lg:hidden">
          <p className="font-display text-xl font-semibold text-navy">{labels.title}</p>
          <button type="button" onClick={() => setOpen(false)} aria-label={labels.close} className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-navy">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain lg:overflow-visible">{children}</div>
        <div className="flex items-center gap-3 border-t border-navy/10 bg-white px-5 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] lg:hidden">
          <a href={clearHref} className="rounded-xl px-4 py-3.5 text-sm font-semibold text-navy/70 ring-1 ring-navy/15">{labels.clear}</a>
          <button type="button" onClick={submit} disabled={count === 0} className="flex-1 rounded-xl bg-turquoise px-5 py-3.5 text-base font-semibold text-navy shadow-lg shadow-turquoise/25 disabled:opacity-50">{labels.show.replace("{n}", String(count))}</button>
        </div>
      </div>
    </div>
  );
}
