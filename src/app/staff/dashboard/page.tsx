export default function StaffDashboard() {
  return (
    <>
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">Academic Year 2024-25</span>
          <h2 className="text-5xl font-bold tracking-tighter text-primary">Institutional Dashboard</h2>
        </div>
        <div className="flex space-x-3">
          <button className="bg-primary text-on-primary px-5 py-2.5 text-xs font-bold uppercase tracking-widest hover:opacity-90">Generate Report</button>
          <button className="bg-surface-container-lowest border border-outline-variant/30 text-stone-600 px-5 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-stone-50">Quick Actions</button>
        </div>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Institution Profile */}
        <div className="md:col-span-8 bg-surface-container-low p-8 relative overflow-hidden group">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-stone-900" style={{fontVariationSettings: "'FILL' 1"}}>account_balance</span>
              <span className="text-xs font-bold uppercase tracking-widest">Institution Profile</span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: "Total Enrollment", value: "12,482" },
                { label: "Faculty Count", value: "642" },
                { label: "Dept. Heads", value: "24" },
                { label: "Active Programs", value: "118" },
              ].map(s => (
                <div key={s.label} className="space-y-1">
                  <p className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">{s.label}</p>
                  <p className="text-3xl font-black tracking-tighter text-black">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-[200px]" style={{fontVariationSettings: "'wght' 200"}}>domain</span>
          </div>
        </div>

        {/* Workflow Health */}
        <div className="md:col-span-4 bg-primary p-8 text-on-primary">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold uppercase tracking-widest">Workflow Health</span>
            <span className="material-symbols-outlined">trending_up</span>
          </div>
          <div className="mt-8 space-y-4">
            <div className="flex justify-between items-end border-b border-white/10 pb-2">
              <span className="text-xs font-medium text-on-primary/60">Success Rate</span>
              <span className="text-2xl font-black italic">98.2%</span>
            </div>
            <div className="flex justify-between items-end border-b border-white/10 pb-2">
              <span className="text-xs font-medium text-on-primary/60">Avg. Resolution</span>
              <span className="text-2xl font-black italic">4.2h</span>
            </div>
          </div>
        </div>

        {/* Fees Overview */}
        <div className="md:col-span-4 bg-surface-container-lowest p-6 border border-stone-200/50">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest">Fees Overview</h3>
            <span className="text-[10px] font-bold text-stone-400">MAY 2024</span>
          </div>
          <div className="flex items-center justify-center py-4">
            <div className="w-32 h-32 rounded-full border-[10px] border-surface-container-high relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-[10px] border-primary border-t-transparent border-r-transparent transform -rotate-45"></div>
              <div className="text-center">
                <p className="text-lg font-black leading-none">72%</p>
                <p className="text-[8px] font-bold text-stone-500 uppercase mt-1">Paid</p>
              </div>
            </div>
          </div>
          <div className="space-y-3 mt-6">
            <div className="flex justify-between text-xs">
              <span className="text-stone-500 font-medium flex items-center"><span className="w-2 h-2 bg-primary rounded-full mr-2"></span>Paid Fees</span>
              <span className="font-bold text-black">$4.2M</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-stone-500 font-medium flex items-center"><span className="w-2 h-2 bg-surface-container-high rounded-full mr-2"></span>Pending</span>
              <span className="font-bold text-black">$1.8M</span>
            </div>
          </div>
        </div>

        {/* Recent Records */}
        <div className="md:col-span-8 bg-surface-container-lowest border border-stone-200/50 overflow-hidden">
          <div className="p-6 border-b border-stone-100 flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest">Recent Record Updates</h3>
            <button className="text-[10px] font-bold text-stone-500 uppercase hover:text-black underline underline-offset-4">View History</button>
          </div>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-stone-50/50 text-stone-500 uppercase tracking-widest font-bold">
                <th className="px-6 py-4 font-bold">Subject</th>
                <th className="px-6 py-4 font-bold">Type</th>
                <th className="px-6 py-4 font-bold">Department</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {[
                { name: "Sarah Chen", type: "Student Profile", dept: "Applied Arts", status: "Verified", time: "14:20" },
                { name: "Dr. James Wilson", type: "Faculty Dossier", dept: "Engineering", status: "Updated", time: "12:15" },
                { name: "Marcus Vane", type: "Student Profile", dept: "Business Admin", status: "Verified", time: "10:05" },
              ].map(r => (
                <tr key={r.name} className="hover:bg-stone-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-black">{r.name}</td>
                  <td className="px-6 py-4">{r.type}</td>
                  <td className="px-6 py-4">{r.dept}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm ${
                      r.status === "Updated" ? "bg-primary text-on-primary" : "bg-stone-100"
                    }`}>{r.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right text-stone-400">{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pending Approvals */}
        <div className="md:col-span-12 bg-surface-container-low p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold tracking-tight">Pending Workflow Approvals</h3>
              <p className="text-xs text-stone-500 font-medium">Attention required for 12 items in your queue</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { cat: "Procurement", title: "Q3 Laboratory Supplies", desc: "Faculty of Chemical Engineering - Request #4421", value: "$12,400.00", primary: true },
              { cat: "Curriculum", title: "New Course: AI Ethics", desc: "Dept. of Philosophy & Computer Science", value: "Level 400", primary: false },
              { cat: "Personnel", title: "Sabbatical Leave: Dr. O'Hara", desc: "Faculty of Historical Studies", value: "6 Months", primary: false },
            ].map(card => (
              <div key={card.title} className={`bg-surface-container-lowest p-5 border-l-4 ${card.primary ? 'border-primary' : 'border-stone-300'} group hover:translate-y-[-2px] transition-transform`}>
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-stone-100 text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-1 text-stone-600">{card.cat}</span>
                  <span className="material-symbols-outlined text-stone-300 text-sm">schedule</span>
                </div>
                <p className="font-bold text-sm mb-1">{card.title}</p>
                <p className="text-xs text-stone-500 line-clamp-1 mb-4">{card.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black">{card.value}</span>
                  <div className="space-x-1">
                    <button className="text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-black px-2 py-1">Details</button>
                    <button className="text-[10px] font-bold uppercase tracking-widest bg-primary text-on-primary px-3 py-1">Approve</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
