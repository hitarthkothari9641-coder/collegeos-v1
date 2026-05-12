"use client";

import { useState } from "react";
import Sidebar from "@/components/ui/Sidebar";
import TopBar from "@/components/ui/TopBar";

const teacherNav = [
  { icon: "dashboard", label: "Dashboard", href: "/teacher/dashboard" },
  { icon: "calendar_today", label: "Schedule", href: "/teacher/schedule" },
  { icon: "school", label: "Classes", href: "/teacher/classes" },
  { icon: "fact_check", label: "Attendance", href: "/teacher/attendance" },
  { icon: "monitoring", label: "Performance", href: "/teacher/performance" },
  { icon: "groups", label: "Clubs/Events", href: "/teacher/clubs-events" },
  { icon: "task_alt", label: "Approvals", href: "/teacher/approvals" },
];

export default function TeacherLayout({ children }) {
  const [showTooltip, setShowTooltip] = useState(false);
  return (
    <div className="flex min-h-screen">
      <Sidebar navItems={teacherNav} portalLabel="Faculty Portal" />
      <main className="flex-1 ml-64 min-h-screen bg-surface">
        <TopBar roleName="Teacher" roleSubtext="Prof. Miller" searchPlaceholder="Search student or class..."
          tabs={[{label:"Overview",active:true},{label:"Analytics"},{label:"Archive"}]} />
        <div className="p-8 space-y-8 max-w-7xl mx-auto">{children}</div>
      </main>
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="bg-black text-white h-14 w-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all group"
        >
          <span className="material-symbols-outlined text-2xl group-hover:rotate-90 transition-transform">add</span>
          {showTooltip && <div className="absolute right-full mr-4 bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap rounded-sm">Create Announcement</div>}
        </button>
      </div>
    </div>
  );
}
