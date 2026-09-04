import { DemoProvider } from "@/lib/demo/store";
import { AdminShell } from "@/components/demo/shell";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <AdminShell>{children}</AdminShell>
    </DemoProvider>
  );
}
