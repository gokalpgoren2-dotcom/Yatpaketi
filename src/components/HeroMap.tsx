import Link from "next/link";
import type { Destination } from "@/lib/data";
import { href, type Lang } from "@/lib/i18n";

// Bodrum – Kekova kıyısının sadeleştirilmiş, çizgi film tarzı haritası. Ölçekli değildir; kıyı şekli gerçeğe benzer.
type Pt = [number, number]; // [boylam, enlem]

const COAST: Pt[] = [
  [27.75, 39.2], [27.55, 38.6], [27.35, 38.2], [27.27, 37.9], [27.12, 37.78], [27.15, 37.7], [27.25, 37.55], [27.2, 37.42], [27.3, 37.33], [27.45, 37.34], [27.6, 37.28], [27.65, 37.2],
  [27.55, 37.13], [27.42, 37.12], [27.3, 37.1], [27.22, 37.05], [27.25, 36.99], [27.33, 36.99], [27.43, 37.02],
  [27.52, 37.03], [27.65, 37.04], [27.8, 37.02], [27.95, 37.03], [28.1, 37.06], [28.3, 37.06], [28.25, 36.97],
  [28.1, 36.9], [27.9, 36.85], [27.7, 36.8], [27.5, 36.76], [27.37, 36.7], [27.45, 36.66], [27.65, 36.71],
  [27.85, 36.72], [27.98, 36.72], [27.95, 36.6], [28.03, 36.54], [28.12, 36.6], [28.2, 36.68], [28.22, 36.75],
  [28.25, 36.82], [28.28, 36.85], [28.38, 36.8], [28.45, 36.72], [28.5, 36.78], [28.55, 36.83], [28.65, 36.78],
  [28.75, 36.7], [28.85, 36.7], [28.95, 36.73], [29.05, 36.68], [29.12, 36.64], [29.15, 36.56], [29.1, 36.48],
  [29.2, 36.38], [29.3, 36.28], [29.4, 36.25], [29.55, 36.22], [29.65, 36.2], [29.8, 36.17], [29.95, 36.22],
  [30.1, 36.28], [30.3, 36.3], [30.7, 36.34], [31.2, 36.4],
];
const ISLANDS: Pt[][] = [
  // Rodos
  [[28.1, 36.4], [28.23, 36.36], [28.25, 36.26], [28.12, 36.12], [28.08, 36.05], [27.88, 35.95], [27.75, 35.88], [27.78, 36.02], [27.72, 36.2], [27.75, 36.32], [27.95, 36.37]],
  // Kos
  [[26.93, 36.75], [27.05, 36.83], [27.28, 36.9], [27.32, 36.85], [27.12, 36.78], [27.0, 36.72]],
  // Simi, Tilos, Halki, Meis
  [[27.8, 36.62], [27.88, 36.63], [27.88, 36.57], [27.8, 36.56]],
  [[27.3, 36.47], [27.42, 36.45], [27.4, 36.38], [27.3, 36.4]],
  [[27.55, 36.25], [27.65, 36.24], [27.6, 36.18]],
  [[29.55, 36.16], [29.63, 36.15], [29.58, 36.11]],
  [[29.82, 36.165], [29.93, 36.185], [29.97, 36.165], [29.9, 36.145]],
];

// Destinasyon adı ya da adresi -> yaklaşık konum. Burada olmayan destinasyonlar haritada pin almaz (menüde yine görünür).
const PLACES: Record<string, Pt> = {
  bodrum: [27.43, 37.03], datca: [27.68, 36.73], marmaris: [28.27, 36.85], dalyan: [28.65, 36.78], gocek: [28.93, 36.74],
  fethiye: [29.12, 36.62], oludeniz: [29.15, 36.56], kalkan: [29.41, 36.25], kas: [29.64, 36.2], bozburun: [28.0, 36.64], turgutreis: [27.26, 37.0], yalikavak: [27.29, 37.1], gokova: [28.3, 37.05],
  akyaka: [28.32, 37.05], datcahisaronukorfezi: [27.78, 36.72], kaskekova: [29.76, 36.19], kekova: [29.9, 36.2], dalaman: [28.8, 36.72], didim: [27.27, 37.37], kusadasi: [27.26, 37.85],
  orhaniye: [28.18, 36.72], hisaronu: [28.12, 36.65], sarigerme: [28.7, 36.7], ekincik: [28.55, 36.83],
};
// Bilgisayarda tabela yönü (yoksa yakın komşuya göre otomatik seçilir).
const SIDE: Record<string, "up" | "down"> = { bodrum: "up", datca: "up", bozburun: "down", marmaris: "up", gocek: "up", fethiye: "down", kaskekova: "up", datcahisaronukorfezi: "up", kas: "up", kekova: "down" };
// Kaş ve Kekova haritada tek pindir.
const ALIAS: Record<string, string> = { kas: "kaskekova", kekova: "kaskekova" };
const norm = (s: string) => s.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/[^a-z]/g, "");

type Route = { name: string; pts: Pt[]; dur: number; begin: number; kind: number };
type Layout = { w: number; h: number; x: (lon: number) => number; y: (la: number) => number; trees: number; boat: number; font: number; routes: Route[] };

// Yatlar, limanlar arasında yalnızca denizdeki rotalarda gider (boylam, enlem). Kalkış limanında belirir, varışta silinir.
const FETHIYE_KAS: Pt[] = [[29.08, 36.58], [29.05, 36.45], [29.12, 36.3], [29.3, 36.2], [29.5, 36.17], [29.66, 36.165], [29.75, 36.15]];
const GOCEK_BODRUM: Pt[] = [[28.93, 36.69], [28.8, 36.58], [28.55, 36.52], [28.3, 36.52], [28.07, 36.47], [27.8, 36.5], [27.55, 36.55], [27.38, 36.62], [27.3, 36.78], [27.4, 36.88], [27.43, 36.98]];
const BODRUM_GOCEK: Pt[] = [...GOCEK_BODRUM].reverse();
const MARMARIS_BOZBURUN: Pt[] = [[28.28, 36.79], [28.25, 36.69], [28.18, 36.59], [28.1, 36.5], [28.0, 36.47], [27.93, 36.54], [27.93, 36.63]];

const ROUTES: Route[] = [
  { name: "Fethiye – Kaş", pts: FETHIYE_KAS, dur: 55, begin: -8, kind: 0 },
  { name: "Göcek – Bodrum", pts: GOCEK_BODRUM, dur: 90, begin: -30, kind: 2 },
  { name: "Marmaris – Bozburun", pts: MARMARIS_BOZBURUN, dur: 38, begin: -14, kind: 1 },
  { name: "Bodrum – Göcek", pts: BODRUM_GOCEK, dur: 90, begin: -75, kind: 1 },
];
const DESKTOP: Layout = { w: 1200, h: 700, x: (lo) => (lo - 24.6) * 215, y: (la) => (37.9 - la) * 269 + 80, trees: 90, boat: 0.5, font: 14, routes: ROUTES };
const MOBILE: Layout = { w: 400, h: 340, x: (lo) => (lo - 26.4) * 100, y: (la) => (37.55 - la) * 125 + 110, trees: 40, boat: 0.3, font: 11, routes: ROUTES };

function curve(pts: Pt[], closed: boolean): string {
  const n = pts.length;
  const at = (i: number) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  const segs = closed ? n : n - 1;
  let d = "";
  for (let i = 0; i < segs; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
}
function inside(p: Pt, poly: Pt[]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

const BOATS = [
  // gulet
  <g key="g"><path d="M62 50 V102 M100 60 V102" stroke="#e8f4fb" strokeWidth="2" /><path d="M60 52 V98 H36 Z" fill="#fff" /><path d="M98 62 V98 H76 Z" fill="#e6f3fb" /><path d="M54 92 H108 L112 100 H52 Z" fill="#e6f3fb" /><path d="M30 100 H128 Q124 118 106 118 H56 Q38 116 30 100 Z" fill="#12395f" /></g>,
  // motor yat
  <g key="y"><path d="M52 100 L66 86 H100 L108 100 Z" fill="#e6f3fb" /><path d="M70 90 H98 L103 98 H66 Z" fill="#2a74ae" /><path d="M34 100 H124 L130 106 L118 118 H46 Q38 116 34 100 Z" fill="#fff" /><path d="M40 106 H124" stroke="#2bb7c4" strokeWidth="2" /></g>,
  // yelkenli
  <g key="s"><path d="M80 44 V104" stroke="#e8f4fb" strokeWidth="2" /><path d="M78 46 V102 H46 Z" fill="#fff" /><path d="M83 56 V102 H112 Z" fill="#cde8f6" /><path d="M38 104 H122 L112 114 Q108 118 100 118 H60 Q52 118 48 114 Z" fill="#fff" /><path d="M44 108.5 H116" stroke="#2bb7c4" strokeWidth="2" /></g>,
];

function MapSvg({ L, destinations, lang, className }: { L: Layout; destinations: Destination[]; lang: Lang; className: string }) {
  const px = (p: Pt): Pt => [L.x(p[0]), L.y(p[1])];
  const coast = COAST.map(px);
  const top = -400;
  const land = `M${coast[0][0].toFixed(1)} ${top} L${coast[0][0].toFixed(1)} ${coast[0][1].toFixed(1)} ${curve(coast, false)} L${coast[coast.length - 1][0].toFixed(1)} ${top} Z`;
  const shore = `M${coast[0][0].toFixed(1)} ${coast[0][1].toFixed(1)} ${curve(coast, false)}`;
  const isl = ISLANDS.map((pts) => { const q = pts.map(px); return `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)} ${curve(q, true)} Z`; });

  const r = rng(L.w);
  const poly: Pt[] = [[coast[0][0], top], ...coast, [coast[coast.length - 1][0], top]];
  const trees: { x: number; y: number; r: number }[] = [];
  for (let k = 0; k < L.trees * 12 && trees.length < L.trees; k++) {
    const p: Pt = [r() * L.w, Math.min(...coast.map((c) => c[1])) * 0 + r() * L.h];
    if (!inside(p, poly)) continue;
    const dist = Math.min(...coast.map((c) => Math.hypot(c[0] - p[0], c[1] - p[1])));
    if (dist < 20 || dist > 200) continue;
    trees.push({ x: p[0], y: p[1], r: (L.w > 600 ? 3 : 2) + r() * (L.w > 600 ? 3.5 : 2.2) });
  }
  const patches: { x: number; y: number; rx: number; ry: number; rot: number }[] = [];
  for (let k = 0; k < 400 && patches.length < (L.w > 600 ? 14 : 6); k++) {
    const p: Pt = [r() * L.w, r() * L.h];
    if (inside(p, poly)) patches.push({ x: p[0], y: p[1], rx: (L.w > 600 ? 70 : 30) + r() * 90, ry: (L.w > 600 ? 30 : 14) + r() * 50, rot: r() * 180 });
  }
  const waves: Pt[] = Array.from({ length: L.w > 600 ? 40 : 14 }, () => [r() * L.w, r() * L.h]);

  const found = new Map<string, { d: Destination; key: string; pos: Pt; label: string }>();
  for (const d of destinations) {
    const raw = [norm(d.slug), norm(d.name)].find((k) => PLACES[k]);
    if (!raw) continue;
    const key = ALIAS[raw] ?? raw;
    const merged = key === "kaskekova";
    const prev = found.get(key);
    // Aynı yer için birden fazla kayıt varsa tek pin kalır; "kas-kekova" kaydı varsa o tercih edilir.
    if (prev && !(merged && norm(d.slug) === "kaskekova")) continue;
    found.set(key, { d, key, pos: px(PLACES[key]), label: merged ? "Kaş - Kekova" : d.name });
  }
  const pins = [...found.values()].sort((a, b) => a.pos[0] - b.pos[0]);

  const en = lang !== "tr";
  const ru = lang === "ru";
  // Telefonda tabelalar üst üste binmesin: her tabela için çakışmayan ilk yüksekliği seç.
  const mobileDy = new Map<string, number>();
  if (L.w < 600) {
    const placed: { x0: number; x1: number; y0: number; y1: number }[] = [];
    const sc = 0.8;
    for (const p of pins) {
      const w = p.label.length * (L.font * 0.62) + 30 * sc;
      let pick = -32;
      for (const c of [-32, 34, -64, 66, -96, 98]) {
        const y = p.pos[1] + c * sc;
        const box = { x0: p.pos[0] - w / 2 - 4, x1: p.pos[0] + w / 2 + 4, y0: y - 13 * sc - 3, y1: y + 13 * sc + 3 };
        if (box.y0 < 0 || box.y1 > L.h) continue;
        if (!placed.some((q) => box.x0 < q.x1 && q.x0 < box.x1 && box.y0 < q.y1 && q.y0 < box.y1)) { pick = c; placed.push(box); break; }
      }
      mobileDy.set(p.key, pick);
    }
  }
  let prevLift = false; // önceki tabela aşağıya alındı mı
  let prevX = -999;
  const s = L.w > 600 ? 1 : 0.8;
  return (
    <svg viewBox={`0 0 ${L.w} ${L.h}`} preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label={ru ? "Карта побережья Бодрум – Кекова" : en ? "Map of the Bodrum – Kekova coast" : "Bodrum – Kekova kıyısı haritası"}>
      {waves.map((w, i) => <path key={i} d={`M${w[0].toFixed(0)} ${w[1].toFixed(0)} q6 -5 12 0 q6 5 12 0`} stroke="#fff" strokeOpacity="0.22" strokeWidth="1.6" fill="none" strokeLinecap="round" />)}
      {/* Kıyıdan açılan sığ su */}
      <path d={shore} fill="none" stroke="#7fdcea" strokeOpacity="0.28" strokeWidth={L.w > 600 ? 46 : 22} strokeLinejoin="round" strokeLinecap="round" />
      <path d={shore} fill="none" stroke="#9fe7f0" strokeOpacity="0.35" strokeWidth={L.w > 600 ? 24 : 12} strokeLinejoin="round" strokeLinecap="round" />
      {isl.map((d, i) => <path key={"h" + i} d={d} fill="none" stroke="#7fdcea" strokeOpacity="0.35" strokeWidth={L.w > 600 ? 26 : 12} strokeLinejoin="round" />)}

      {/* Süzülen yatlar: limanlar arasında, yalnızca denizdeki rotalarda */}
      {L.routes.map((rt, i) => {
        const q = rt.pts.map(px);
        const path = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)} ${curve(q, false)}`;
        const west = q[q.length - 1][0] < q[0][0];
        const common = { dur: `${rt.dur}s`, begin: `${rt.begin}s`, repeatCount: "indefinite" } as const;
        return (
          <g key={i} opacity="0">
            <title>{rt.name}</title>
            <animateMotion {...common} path={path} calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;0.1;0.92;1" />
            <animate {...common} attributeName="opacity" values="0;0.95;0.95;0" keyTimes="0;0.1;0.9;1" />
            <ellipse cx="0" cy="2" rx={60 * L.boat} ry={3 * L.boat} fill="#fff" fillOpacity="0.35" />
            <g transform={`scale(${west ? -L.boat : L.boat} ${L.boat}) translate(-80 -120)`}><g className="pk-sway">{BOATS[rt.kind]}</g></g>
          </g>
        );
      })}

      {/* Kara */}
      <path d={land} fill="#5c9a69" stroke="#efdca3" strokeWidth={L.w > 600 ? 7 : 4} strokeLinejoin="round" />
      {isl.map((d, i) => <path key={"i" + i} d={d} fill="#5c9a69" stroke="#efdca3" strokeWidth={L.w > 600 ? 6 : 3.5} strokeLinejoin="round" />)}
      {patches.map((q, i) => <ellipse key={"p" + i} cx={q.x} cy={q.y} rx={q.rx} ry={q.ry} fill={i % 2 ? "#4f8e5f" : "#78b583"} fillOpacity="0.28" transform={`rotate(${q.rot} ${q.x} ${q.y})`} />)}
      {trees.map((t, i) => (
        <g key={i}><circle cx={t.x} cy={t.y} r={t.r} fill="#3f7c52" /><circle cx={t.x - t.r * 0.25} cy={t.y - t.r * 0.3} r={t.r * 0.55} fill="#68ab76" /></g>
      ))}

      {/* Deniz ve ada adları */}
      {L.w > 600 && <text x={L.x(29.3)} y={L.y(35.95)} fill="#fff" fillOpacity="0.5" fontSize={L.font} fontStyle="italic" letterSpacing="3">{ru ? "СРЕДИЗЕМНОЕ МОРЕ" : en ? "MEDITERRANEAN" : "AKDENİZ"}</text>}
      <text x={L.x(27.95)} y={L.y(36.15)} textAnchor="middle" fill="#fff" fillOpacity="0.75" fontSize={L.font - 2} fontStyle="italic" letterSpacing="2">{ru ? "РОДОС" : en ? "RHODES" : "RODOS"}</text>
      <text x={L.x(27.1)} y={L.y(36.7)} textAnchor="middle" fill="#fff" fillOpacity="0.7" fontSize={L.font - 3} fontStyle="italic" letterSpacing="2">KOS</text>

      {/* Destinasyon tabelaları: dokununca o bölgenin yatları açılır */}
      {pins.map(({ d, key, pos, label }, i) => {
        const w = label.length * (L.font * 0.62) + 30 * s;
        const mdy = mobileDy.get(key);
        const close = L.w > 600 && pos[0] - prevX < 130 && !prevLift;
        prevLift = close; prevX = pos[0];
        const side = SIDE[key];
        const dy = (L.w < 600 ? mdy ?? -32 : side ? (side === "down" ? 34 : -34) : close ? 34 : -34) * s;
        const below = dy > 0;
        return (
          <Link key={d.slug} href={`${href(lang, "/tekneler")}?destinasyon=${d.slug}`} aria-label={`${label} ${ru ? "яхты" : en ? "boats" : "tekneleri"}`} style={{ pointerEvents: "auto" }}>
            <g className="pk-link" transform={`translate(${pos[0].toFixed(1)} ${pos[1].toFixed(1)})`}>
              <g className="pk-pin" style={{ animationDelay: `${i * 0.6}s` }}>
                <circle r={9 * s} fill="#fff" fillOpacity="0.45" />
                <circle r={5.5 * s} fill="#1bb4c4" stroke="#fff" strokeWidth={2 * s} />
                <path d={below ? `M0 ${6 * s} V${dy - 8 * s}` : `M0 ${-6 * s} V${dy + 12 * s}`} stroke="#fff" strokeWidth={1.6 * s} strokeOpacity="0.8" />
                <rect className="pk-pill" x={-w / 2} y={dy - 13 * s} width={w} height={26 * s} rx={13 * s} fill="#fff" stroke="#0b3a6a" strokeOpacity="0.15" />
                <text className="pk-name" x="0" y={dy + L.font * 0.36} textAnchor="middle" fontSize={L.font} fontWeight="700" fill="#0b3a6a">{label}</text>
              </g>
            </g>
          </Link>
        );
      })}
    </svg>
  );
}

export function HeroMap({ destinations, lang = "tr" }: { destinations: Destination[]; lang?: Lang }) {
  return (
    <div className="absolute inset-0 -z-10">
      {/* Başlık okunsun diye ortayı hafifçe koyulaştırır; tabelalara dokunmayı engellemez */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(5,34,74,0.6),rgba(5,34,74,0.08)_72%)] lg:bg-[linear-gradient(90deg,rgba(5,34,74,0.45),rgba(5,34,74,0.1)_34%,rgba(5,34,74,0)_46%)]" />
      {/* Telefon: haritanın yalnızca alt kısmı görünür, üstü denize karışır */}
      <MapSvg L={MOBILE} destinations={destinations} lang={lang} className="absolute inset-x-0 bottom-0 h-[22rem] w-full lg:hidden [mask-image:linear-gradient(to_bottom,transparent,black_28%)]" />
      {/* Masaüstü: harita kendi oranında (1200×700) sağa yaslanır; geniş ekranda büyüyüp taşmaz, tabelalar normal boyda kalır. */}
      <div className="absolute inset-y-0 right-0 hidden aspect-[12/7] h-full lg:block [mask-image:linear-gradient(to_right,transparent,black_14%)]">
        <MapSvg L={DESKTOP} destinations={destinations} lang={lang} className="h-full w-full" />
      </div>
    </div>
  );
}
