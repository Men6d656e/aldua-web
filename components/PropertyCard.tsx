import Link from "next/link";
import { whatsappHref } from "@/lib/site";
import { formatPkrLac } from "@/lib/format";

type Property = {
  id: string;
  title: string;
  slug: string;
  type: string;
  status: string;
  marla: string;
  price: number;
  pricePerMarla: number | null;
  corner: boolean;
  parkFacing: boolean;
  possession: string | null;
  society?: { name: string; slug: string; city: string } | null;
  images?: { url: string }[];
};

export default function PropertyCard({ property: p }: { property: Property }) {
  const img = p.images?.[0]?.url;
  const statusColor = p.status === "sold" ? "bg-gray-400" : p.status === "booking" ? "bg-amber-500" : "bg-green-600";
  const statusLabel = p.status === "sold" ? "Sold" : p.status === "booking" ? "Booking" : "Available";
  return (
    <article className="card overflow-hidden">
      <div className="relative aspect-[4/3] bg-muted">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={p.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">{p.society?.name ?? "ALDUA"}</div>
        )}
        <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white ${statusColor}`}>{statusLabel}</span>
        <span className="absolute right-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-semibold">{p.marla} Marla</span>
      </div>
      <div className="space-y-3 p-5">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">{formatPkrLac(p.price)}</p>
          {p.pricePerMarla ? <p className="text-xs text-ink/55">{formatPkrLac(p.pricePerMarla)} / marla</p> : null}
        </div>
        <div>
          <h3 className="text-base font-semibold leading-snug">{p.title}</h3>
          <p className="mt-1 text-sm text-ink/60">{p.society?.name ?? ""}{p.society?.city ? `, ${p.society.city}` : ""}</p>
        </div>
        <p className="text-xs text-ink/60">
          {p.marla} marla · {p.corner ? "Corner · " : ""}{p.parkFacing ? "Park-facing · " : ""}{p.possession ?? ""}
        </p>
        <div className="flex items-center gap-2 pt-1">
          <Link href={`/properties/${p.slug}`} className="btn-ghost flex-1 !py-2.5 text-xs">View details</Link>
          <a href={whatsappHref(`Assalam o Alaikum, I am interested in the ${p.marla} Marla property in ${p.society?.name ?? ""} (ID ${p.id}). Is it available?`)} target="_blank" rel="noreferrer" className="btn-primary flex-1 !py-2.5 text-xs">WhatsApp</a>
        </div>
      </div>
    </article>
  );
}