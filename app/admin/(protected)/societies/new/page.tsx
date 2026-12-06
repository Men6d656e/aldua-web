import SocietyForm from "@/components/admin/SocietyForm";
import PageHeader from "@/components/admin/PageHeader";

export default function NewSocietyPage() {
  return (
    <div>
      <PageHeader
        title="New society"
        description="Group plots under the area they are in."
      />
      <SocietyForm />
    </div>
  );
}
