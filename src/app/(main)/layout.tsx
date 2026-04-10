import { BottomNav } from "@/components/BottomNav";
import { SideNav } from "@/components/SideNav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <SideNav />

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-h-screen lg:min-h-0">
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative scrollbar-hide">
          {children}
        </main>

        {/* Mobile bottom nav only */}
        <div className="lg:hidden">
          <BottomNav />
        </div>
      </div>
    </div>
  );
}
