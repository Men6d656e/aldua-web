import { getSiteSettings } from "@/lib/db/queries";

export default async function AboutPage() {
  const s = await getSiteSettings();
  return (
    <div className="container-page py-10 max-w-3xl">
      <h1 className="font-display text-3xl font-semibold tracking-tight">About ALDUA</h1>
      <p className="mt-4 text-ink/70 leading-relaxed">
        ALDUA Properties helps buyers and sellers in Faisalabad with verified listings, clear prices, and one accountable person from the first visit to the registry desk.
      </p>
      <div className="mt-8 card p-6">
        <div className="flex items-center gap-4">
          {s.ownerPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.ownerPhoto} alt={s.ownerName} className="h-20 w-20 rounded-full object-cover" />
          ) : null}
          <div>
            <p className="font-display text-xl font-semibold">{s.ownerName}</p>
            <p className="text-sm text-ink/60">{s.ownerTitle}</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink/70">“{s.ownerQuote}”</p>
      </div>
      <div className="mt-8">
        <h2 className="font-semibold">How we check a plot</h2>
        <ul className="mt-2 space-y-1 text-sm text-ink/70">
          <li>✓ Ownership papers</li>
          <li>✓ Society approval</li>
          <li>✓ No duplicate sale</li>
        </ul>
      </div>
    </div>
  );
}