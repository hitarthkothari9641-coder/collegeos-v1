"use client";

import { useState } from "react";

export default function TopBar({
  tabs,
  roleName = "Admin",
  roleSubtext = "Global Permissions",
  showSearch = true,
  searchPlaceholder = "Global search entities...",
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeTab, setActiveTab] = useState(
    tabs ? tabs.findIndex((t) => t.active) : 0
  );

  const notifications = [
    { title: "New assignment submitted", time: "2 min ago" },
    { title: "Schedule updated for tomorrow", time: "1 hour ago" },
    { title: "System maintenance tonight", time: "3 hours ago" },
  ];

  return (
    <header className="bg-stone-50/80 backdrop-blur-xl sticky top-0 z-30 flex items-center justify-between px-8 py-4 w-full">
      <div className="flex items-center gap-8 flex-1">
        {showSearch && (
          <div className="relative w-full max-w-md">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-lg">
              search
            </span>
            <input
              className="w-full bg-stone-100 border-none text-sm px-10 py-2 focus:ring-0 placeholder:text-stone-400 rounded-sm"
              placeholder={searchPlaceholder}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-black"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}
          </div>
        )}
        {tabs && (
          <div className="hidden md:flex items-center gap-6">
            {tabs.map((tab, index) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(index)}
                className={`text-sm py-1 transition-colors ${
                  index === activeTab
                    ? "text-black font-semibold border-b-2 border-black"
                    : "text-stone-500 font-medium hover:text-black"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <button
            className="relative text-stone-500 hover:text-black transition-colors"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-black rounded-full"></span>
          </button>
          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-72 bg-white border border-stone-200 shadow-xl z-50 animate-fade-in">
              <div className="p-3 border-b border-stone-100">
                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Notifications</p>
              </div>
              {notifications.map((n, i) => (
                <div key={i} className="p-3 hover:bg-stone-50 cursor-pointer border-b border-stone-50 last:border-0">
                  <p className="text-xs font-medium">{n.title}</p>
                  <p className="text-[10px] text-stone-400 mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <button className="text-stone-500 hover:text-black transition-colors">
          <span className="material-symbols-outlined">apps</span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-stone-200">
          <div className="text-right">
            <p className="text-xs font-bold text-black uppercase tracking-wider">
              {roleName}
            </p>
            <p className="text-[10px] text-stone-500">{roleSubtext}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-stone-200 flex items-center justify-center">
            <span className="material-symbols-outlined text-stone-500 text-lg">
              person
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
