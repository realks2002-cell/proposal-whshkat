import { DemoStoreProvider } from "@/lib/demo/store";
import { DemoShell } from "@/components/demo/shell";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoStoreProvider>
      <DemoShell>{children}</DemoShell>
    </DemoStoreProvider>
  );
}
