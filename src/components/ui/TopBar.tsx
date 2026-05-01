"use client";

interface TopBarProps {
  title?: string;
  tabs?: { label: string; active?: boolean }[];
  roleName?: string;
  roleSubtext?: string;
  avatarSrc?: string;
  showSearch?: boolean;
  searchPlaceholder?: string;
}

export default function TopBar({
  tabs,
  roleName = "Admin",
  roleSubtext = "Global Permissions",
  showSearch = true,
  searchPlaceholder = "Global search entities...",
}: TopBarProps) {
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
            />
          </div>
        )}
        {tabs && (
          <div className="hidden md:flex items-center gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                className={`text-sm py-1 transition-colors ${
                  tab.active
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
        <button className="relative text-stone-500 hover:text-black transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-black rounded-full"></span>
        </button>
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
