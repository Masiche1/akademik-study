import type { ImageDiagram, PriceTagsDiagram, ReceiptDiagram } from "@/convex/schema/diagram.ts";
import { cn } from "@/lib/utils.ts";

/** Shop receipt in a till-roll style. "?" cells are highlighted as the value to find. */
export function ReceiptView({ diagram }: { diagram: ReceiptDiagram }) {
  const hasQty = diagram.items.some((i) => i.qty);
  const hasUnit = diagram.items.some((i) => i.unitPrice);
  const cell = (v?: string) => (
    <span className={cn(v === "?" && "rounded bg-accent/40 px-1.5 font-semibold text-accent-foreground")}>{v ?? ""}</span>
  );
  return (
    <div className="mx-auto w-full max-w-sm rounded-md border border-dashed border-foreground/30 bg-background px-4 py-4 font-mono text-[13px] shadow-sm">
      <p className="text-center text-sm font-bold tracking-wider uppercase">{diagram.shop}</p>
      {diagram.subtitle && <p className="text-center text-xs text-muted-foreground">{diagram.subtitle}</p>}
      <div className="my-3 border-t border-dashed border-foreground/30" />
      <table className="w-full">
        <thead>
          <tr className="text-left text-[11px] text-muted-foreground uppercase">
            <th className="pb-1 font-medium">Item</th>
            {hasQty && <th className="pb-1 text-right font-medium">Qty</th>}
            {hasUnit && <th className="pb-1 text-right font-medium">Each</th>}
            <th className="pb-1 text-right font-medium">KSh</th>
          </tr>
        </thead>
        <tbody>
          {diagram.items.map((it, i) => (
            <tr key={i} className="align-top">
              <td className="py-0.5 pr-2">{it.name}</td>
              {hasQty && <td className="py-0.5 text-right">{cell(it.qty)}</td>}
              {hasUnit && <td className="py-0.5 pl-2 text-right">{cell(it.unitPrice)}</td>}
              <td className="py-0.5 pl-2 text-right">{cell(it.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {diagram.totals && diagram.totals.length > 0 && (
        <>
          <div className="my-3 border-t border-dashed border-foreground/30" />
          {diagram.totals.map((t, i) => (
            <div key={i} className={cn("flex justify-between py-0.5", t.bold && "text-sm font-bold")}>
              <span>{t.label}</span>
              {cell(t.value)}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

/** Shelf price tags for comparing offers. */
export function PriceTagsView({ diagram }: { diagram: PriceTagsDiagram }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {diagram.tags.map((t, i) => (
        <div key={i} className="w-36 overflow-hidden rounded-lg border-2 border-primary/60 bg-background text-center shadow-sm">
          {t.badge && (
            <div className="bg-destructive px-1.5 py-0.5 text-[10px] leading-tight font-bold text-white">{t.badge}</div>
          )}
          <div className={cn("bg-primary/10 px-2 pb-2 text-sm font-semibold", t.badge ? "pt-2" : "pt-5")}>{t.name}</div>
          <div className="px-2 py-2">
            {t.oldPrice && <p className="text-xs text-muted-foreground line-through">{t.oldPrice}</p>}
            <p className="font-serif text-xl font-bold text-primary">{t.price}</p>
            {t.detail && <p className="text-xs text-muted-foreground">{t.detail}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ImageView({ diagram }: { diagram: ImageDiagram }) {
  return <img src={diagram.url} alt={diagram.alt} loading="lazy" className="mx-auto max-h-72 w-full rounded-lg object-cover" />;
}
