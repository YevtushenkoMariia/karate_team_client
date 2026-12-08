import { SupportForm } from "@/features/support";
import PageShell from "@/shared/components/PageShell";

export default function Support() {
  return (
    <PageShell title="Підтримка">
      <SupportForm />
    </PageShell>
  );
}
