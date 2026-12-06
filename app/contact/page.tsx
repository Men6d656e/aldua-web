import { getSiteSettings } from "@/lib/db/queries";
import { whatsappHref } from "@/lib/site";

export default async function ContactPage() {
  const s = await getSiteSettings();
  return (
    <div className="container-page py-10 max-w-2xl">
      <h1 className="font-display text-3xl font-semibold tracking-tight">Contact</h1>
      <div className="mt-6 card p-6 space-y-4">
        <a href={whatsappHref()} target="_blank" rel="noreferrer" className="btn-primary w-full text-center">Talk on WhatsApp</a>
        <p className="text-sm">Phone: {s.phone}</p>
        <p className="text-sm">Email: {s.email}</p>
        <p className="text-sm">Address: {s.address}</p>
        <p className="text-sm">Hours: {s.hours}</p>
        {s.mapUrl ? <a href={s.mapUrl} target="_blank" rel="noreferrer" className="text-sm text-clay underline">Open map →</a> : null}
      </div>
      <div className="mt-6">
        <h2 className="font-semibold">FAQs</h2>
        <ul className="mt-2 space-y-2 text-sm text-ink/70">
          <li><strong>Do you charge a fee?</strong> No fee to enquire; standard commission on successful deal.</li>
          <li><strong>Can I visit before paying?</strong> Yes, free site visit.</li>
          <li><strong>Do you help with transfer?</strong> Yes, transfer support included.</li>
        </ul>
      </div>
    </div>
  );
}