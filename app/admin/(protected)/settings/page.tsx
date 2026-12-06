import { getSiteSettings } from "@/lib/db/queries";
import SettingsForm from "@/components/admin/SettingsForm";
import PageHeader from "@/components/admin/PageHeader";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Contact details, homepage copy, owner card and search preview."
      />
      <SettingsForm
        initial={{
          whatsapp: settings.whatsapp ?? "",
          phone: settings.phone ?? "",
          email: settings.email ?? "",
          address: settings.address ?? "",
          hours: settings.hours ?? "",
          facebook: settings.facebook ?? "",
          instagram: settings.instagram ?? "",
          youtube: settings.youtube ?? "",
          mapUrl: settings.mapUrl ?? "",
          heroTitle: settings.heroTitle ?? "",
          heroSubline: settings.heroSubline ?? "",
          heroImage: settings.heroImage ?? "",
          ownerName: settings.ownerName ?? "",
          ownerTitle: settings.ownerTitle ?? "",
          ownerQuote: settings.ownerQuote ?? "",
          ownerPhoto: settings.ownerPhoto ?? "",
          seoTitle: settings.seoTitle ?? "",
          seoDescription: settings.seoDescription ?? "",
        }}
      />
    </div>
  );
}
