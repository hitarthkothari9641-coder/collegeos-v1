"use client";

import Sidebar from "@/components/ui/Sidebar";
import TopBar from "@/components/ui/TopBar";

const adminNav = [
  { icon: "dashboard", label: "Dashboard", href: "/admin/dashboard" },
  { icon: "account_balance", label: "Institutions", href: "/admin/institutions" },
  { icon: "alt_route", label: "Workflows", href: "/admin/workflows" },
  { icon: "group", label: "Users", href: "/admin/users" },
  { icon: "web", label: "Page Builder", href: "/admin/page-builder" },
  { icon: "analytics", label: "Analytics", href: "/admin/analytics" },
  { icon: "settings", label: "Settings", href: "/admin/settings" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar navItems={adminNav} portalLabel="Super Admin" />
      <main className="flex-1 ml-64 min-h-screen bg-surface">
        <TopBar
          roleName="Super Admin"
          roleSubtext="Global Permissions"
          searchPlaceholder="Global search entities..."
        />
        <div className="p-8 max-w-7xl mx-auto space-y-12">{children}</div>
      </main>
    </div>
  );
}
