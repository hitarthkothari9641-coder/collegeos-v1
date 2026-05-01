import StatCard from "@/components/ui/StatCard";

const institutions = [
  {
    name: "Evergreen Institute of Technology",
    location: "Washington, USA",
    subdomain: "evergreen.college-os.com",
    status: "Operational",
    statusColor: "bg-emerald-500",
    users: "12,402",
  },
  {
    name: "Summit Medical Academy",
    location: "Zurich, Switzerland",
    subdomain: "summit-med.college-os.com",
    status: "Operational",
    statusColor: "bg-emerald-500",
    users: "4,120",
  },
  {
    name: "Novus Design University",
    location: "Milan, Italy",
    subdomain: "novus.college-os.com",
    status: "Maintenance",
    statusColor: "bg-amber-500",
    users: "2,890",
  },
];

const systemLogs = [
  {
    title: "SSL Renewal Successful",
    source: "summit-med.college-os.com",
    time: "2 mins ago",
    dotColor: "bg-black",
  },
  {
    title: "Bulk Student Sync Triggered",
    source: "novus.college-os.com",
    time: "45 mins ago",
    dotColor: "bg-black",
  },
  {
    title: "API Latency Spike Detected",
    source: "Global - Frankfurt-1",
    time: "1 hour ago",
    dotColor: "bg-amber-500",
  },
];

export default function AdminDashboard() {
  return (
    <>
      {/* Hero Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-fade-in-up">
        <div>
          <h2 className="text-[3.5rem] font-black tracking-tighter leading-none text-primary">
            Overview
          </h2>
          <p className="text-on-surface-variant font-medium mt-2 max-w-md">
            Real-time telemetry and institutional health metrics across the
            College OS network.
          </p>
        </div>
        <button className="bg-primary text-on-primary font-bold px-6 py-3 flex items-center gap-2 text-sm hover:opacity-90 transition-opacity active:scale-95">
          <span className="material-symbols-outlined text-lg">add</span>
          ADD NEW COLLEGE
        </button>
      </section>

      {/* KPI Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-1 stagger-children">
        <StatCard label="Total Colleges" value="142" change="+4%" changeType="positive" />
        <StatCard label="Global Users" value="84.2k" change="+12%" changeType="positive" />
        <StatCard label="Active Sessions" value="12.1k" change="Live" changeType="neutral" />
        <StatCard label="Uptime Score" value="99.98%" inverted icon="verified" />
      </section>

      {/* Institutional Registry Table */}
      <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
        <div className="flex items-center justify-between border-b border-stone-200 pb-4">
          <h3 className="text-xl font-bold tracking-tight">
            Institutional Registry
          </h3>
          <div className="flex gap-4">
            {["Active", "Pending", "Archived"].map((tab) => (
              <button
                key={tab}
                className="text-[11px] font-bold uppercase tracking-widest text-stone-400 hover:text-black transition-colors"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-2">
            <thead>
              <tr className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
                <th className="px-6 py-3">Institution</th>
                <th className="px-6 py-3">Subdomain</th>
                <th className="px-6 py-3 text-center">Status</th>
                <th className="px-6 py-3">Users</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {institutions.map((inst) => (
                <tr
                  key={inst.name}
                  className="bg-surface-container-lowest hover:bg-stone-50 transition-colors group"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-stone-100 flex items-center justify-center">
                        <span className="material-symbols-outlined text-stone-600">
                          domain
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-black leading-none">
                          {inst.name}
                        </p>
                        <p className="text-[11px] text-stone-400 mt-1 uppercase tracking-tight">
                          {inst.location}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-xs font-medium text-stone-600 bg-stone-100 px-2 py-1">
                      {inst.subdomain}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span
                      className={`inline-block w-2 h-2 ${inst.statusColor} rounded-full mr-2`}
                    ></span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-black">
                      {inst.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm font-bold">{inst.users}</p>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="material-symbols-outlined text-stone-400 hover:text-black">
                      more_vert
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between pt-6">
          <p className="text-xs font-medium text-stone-500">
            Showing 1-10 of 142 Institutions
          </p>
          <div className="flex gap-2">
            <button className="w-8 h-8 flex items-center justify-center border border-stone-200 text-stone-400 hover:border-black hover:text-black transition-all">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center bg-black text-white text-xs font-bold">1</button>
            <button className="w-8 h-8 flex items-center justify-center border border-stone-200 text-xs font-bold hover:bg-stone-50">2</button>
            <button className="w-8 h-8 flex items-center justify-center border border-stone-200 text-xs font-bold hover:bg-stone-50">3</button>
            <button className="w-8 h-8 flex items-center justify-center border border-stone-200 text-stone-400 hover:border-black hover:text-black transition-all">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Analytics + Activity Feed */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-12 border-t border-stone-200 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
        {/* Network Growth Chart */}
        <div className="lg:col-span-2 space-y-6">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
            Network Growth (Last 30 Days)
          </h4>
          <div className="h-64 w-full bg-surface-container-low flex items-end justify-between p-8 gap-2 relative group">
            {[40, 65, 50, 85, 45, 95, 75].map((h, i) => (
              <div
                key={i}
                className={`w-full transition-all group-hover:bg-primary-container ${
                  h > 60 ? "bg-black" : "bg-black/10"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="bg-black text-white px-3 py-1.5 text-[10px] font-bold">
                +28% Peak Usage
              </span>
            </div>
          </div>
        </div>

        {/* System Logs */}
        <div className="space-y-6">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
            System Logs
          </h4>
          <div className="space-y-4">
            {systemLogs.map((log, i) => (
              <div key={i} className="flex gap-4">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${log.dotColor} mt-1.5 shrink-0`}
                />
                <div>
                  <p className="text-xs font-bold leading-tight">{log.title}</p>
                  <p className="text-[10px] text-stone-500 mt-1 uppercase">
                    {log.source}
                  </p>
                  <p className="text-[10px] text-stone-400 mt-1 font-medium">
                    {log.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full py-3 border border-stone-200 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
            View All Audit Logs
          </button>
        </div>
      </section>
    </>
  );
}
