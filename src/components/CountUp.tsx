"use client";

import { useEffect, useRef, useState } from "react";

// Görünür olunca sıfırdan hedefe sayan rakam. "100+" gibi eklerini korur; sayı değilse olduğu gibi gösterir.
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const target = m ? Number(m[2]) : 0;
  const [n, setN] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!m || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      // Başlangıç ilk karede alınır; kare zamanı öncesine düşüp eksi sayı göstermesin diye oran 0–1 arasında tutulur.
      let t0 = 0;
      const tick = (t: number) => {
        if (!t0) t0 = t;
        const k = Math.max(0, Math.min(1, (t - t0) / 1600));
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    obs.observe(ref.current);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref} className={className}>{m ? `${m[1]}${n}${m[3]}` : value}</span>;
}
