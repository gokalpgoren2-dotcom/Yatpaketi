import Link from "next/link";
import type { SeoBlock } from "@/lib/seo-content";

// Sayfa altındaki kısa tanıtım metni ve ilgili sayfalara bağlantılar (arama motorları ve ziyaretçiler için).
export function SeoText({ block, className = "" }: { block: SeoBlock; className?: string }) {
  return (
    <section className={`max-w-3xl ${className}`}>
      <h2 className="font-display text-2xl text-navy">{block.title}</h2>
      {block.paras.map((p, i) => (
        <p key={i} className="mt-3 leading-relaxed text-navy/75">{p}</p>
      ))}
      {block.links.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {block.links.map(([label, to]) => (
            <li key={to}>
              <Link href={to} className="inline-block rounded-full bg-mist px-4 py-2 text-sm font-medium text-navy/80 ring-1 ring-navy/10 hover:text-navy hover:ring-turquoise/60">{label}</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
