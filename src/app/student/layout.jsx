"use client";

import { useState } from "react";
import Sidebar from "@/components/ui/Sidebar";
import TopBar from "@/components/ui/TopBar";

const studentNav = [
  { icon: "dashboard", label: "Dashboard", href: "/student/dashboard" },
  { icon: "school", label: "Classes", href: "/student/classes" },
  { icon: "groups", label: "Clubs", href: "/student/clubs" },
  { icon: "event", label: "Events", href: "/student/events" },
  { icon: "analytics", label: "Academics", href: "/student/academics" },
  { icon: "exit_to_app", label: "Leave System", href: "/student/leave" },
  { icon: "work", label: "Portfolio", href: "/student/portfolio" },
];

export default function StudentLayout({ children }) {
  const [showFabMenu, setShowFabMenu] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar navItems={studentNav} portalLabel="Student Portal" />
      <main className="flex-1 ml-64 min-h-screen bg-surface">
        <TopBar
          roleName="Student"
          roleSubtext="Alexander Steele"
          searchPlaceholder="Find records..."
          tabs={[
            { label: "Overview", active: true },
            { label: "Analytics" },
            { label: "Schedule" },
          ]}
        />
        <section className="p-8 max-w-7xl mx-auto">{children}</section>
      </main>
      {/* FAB */}
      <div className="fixed bottom-8 right-8 z-50">
        {showFabMenu && (
          <div className="absolute bottom-16 right-0 bg-white border border-stone-200 shadow-xl w-48 animate-fade-in-up">
            {["New Assignment", "Ask Question", "Book Office Hours"].map((item) => (
              <button key={item} className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-stone-50 transition-colors">
                {item}
              </button>
            ))}
          </div>
        )}
        <button
          onClick={() => setShowFabMenu(!showFabMenu)}
          className="w-14 h-14 bg-primary text-on-primary flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
        >
          <span className={`material-symbols-outlined text-2xl transition-transform ${showFabMenu ? "rotate-45" : ""}`}>add</span>
        </button>
      </div>
    </div>
  );
}
