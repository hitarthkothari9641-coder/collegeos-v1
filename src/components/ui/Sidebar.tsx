"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavItem {
  icon: string;
  label: string;
  href: string;
}

interface SidebarProps {
  navItems: NavItem[];
  bottomItems?: NavItem[];
  portalLabel?: string;
}

export default function Sidebar({
  navItems,
  bottomItems,
  portalLabel = "Institutional Portal",
}: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === pathname) return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 z-40 bg-stone-100 flex flex-col p-4 border-r border-stone-200/20">
      {/* Branding */}
      <div className="mb-10 px-2 flex flex-col gap-1">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm">
            <span
              className="material-symbols-outlined text-white text-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              school
            </span>
          </div>
          <h1 className="text-lg font-black text-black uppercase tracking-tighter">
            College OS
          </h1>
        </Link>
        <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500 pl-11">
          {portalLabel}
        </p>
      </div>

      {/* Primary Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-150 ${
                active
                  ? "bg-white text-black font-bold shadow-sm translate-x-1"
                  : "text-stone-500 hover:text-black hover:bg-stone-200"
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {item.icon}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="mt-auto border-t border-stone-200/50 pt-4 space-y-1">
        {(bottomItems ?? [
          { icon: "help", label: "Support", href: "#" },
          { icon: "logout", label: "Log Out", href: "/login" },
        ]).map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="text-stone-500 hover:text-black hover:bg-stone-200 transition-all flex items-center gap-3 px-3 py-2.5 rounded-md"
          >
            <span className="material-symbols-outlined text-[20px]">
              {item.icon}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
