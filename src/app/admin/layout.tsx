import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata = {
  title: { default: "Admin", template: "%s | Admin — Hora da Notícia" },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-muted">
      <AdminSidebar />
      <main className="flex-1 overflow-auto min-w-0">
        {/* Spacer for mobile fixed top bar */}
        <div className="h-14 lg:hidden" />
        {children}
      </main>
    </div>
  );
}
