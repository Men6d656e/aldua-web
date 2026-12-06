import SocietyForm from "@/components/admin/SocietyForm";
export default function NewSocietyPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">New society</h1>
      <SocietyForm />
    </div>
  );
}