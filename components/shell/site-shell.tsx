import { Rail } from "@/components/shell/rail";
import { Footer } from "@/components/shell/footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-sheet flex-col lg:flex-row">
      <Rail />
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
