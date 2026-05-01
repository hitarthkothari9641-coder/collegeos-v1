"use client";

import Sidebar from "@/components/ui/Sidebar";
import TopBar from "@/components/ui/TopBar";

const staffNav = [
  { icon: "dashboard", label: "Dashboard", href: "/staff/dashboard" },
  { icon: "account_balance", label: "Profile", href: "/staff/profile" },
  { icon: "payments", label: "Fees", href: "/staff/fees" },
  { icon: "folder_shared", label: "Records", href: "/staff/records" },
  { icon: "description", label: "Documents", href: "/staff/documents" },
  { icon: "account_tree", label: "Org Structure", href: "/staff/org-structure" },
  { icon: "alt_route", label: "Workflows", href: "/staff/workflows" },
];

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar navItems={staffNav} portalLabel="Staff Operations" />
      <main className="flex-1 ml-64 min-h-screen bg-surface">
        <TopBar roleName="Staff" roleSubtext="Operations Engine" searchPlaceholder="Search students, workflows, or reports..." />
        <div className="p-8 max-w-7xl mx-auto space-y-8">{children}</div>
      </main>
    </div>
  );
}
