import { getSiteSettings } from "@/lib/db/queries";
import SettingsForm from "@/components/admin/SettingsForm";

export default async function SettingsPage() {
  const s = await getSiteSettings();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <SettingsForm initial={s} />
    </div>
  );
}