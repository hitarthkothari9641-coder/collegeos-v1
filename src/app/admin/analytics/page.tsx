export default function AdminAnalytics() {
  return (
    <>
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Intelligence Center</span>
          <h2 className="text-[3.5rem] font-black tracking-tighter leading-none text-primary">Analytics</h2>
          <p className="text-on-surface-variant font-medium mt-2 max-w-md">Cross-institutional performance metrics, revenue analytics, and usage heatmaps.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-low px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-stone-500 hover:text-black">Last 7 Days</button>
          <button className="bg-primary text-on-primary px-4 py-2 text-[10px] font-bold uppercase tracking-widest">Last 30 Days</button>
          <button className="bg-surface-container-low px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-stone-500 hover:text-black">Quarter</button>
        </div>
      </section>

      {/* Revenue Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-1">
        <div className="bg-primary text-on-primary p-8 flex flex-col justify-between h-48 relative overflow-hidden">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 z-10">Monthly Revenue</p>
          <span className="text-5xl font-black tracking-tighter text-white z-10">$2.4M</span>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <span className="material-symbols-outlined text-[120px] text-white">payments</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-8 flex flex-col justify-between h-48">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">MRR Growth</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black tracking-tighter">+18.4%</span>
            <span className="text-xs font-bold text-emerald-600">↑</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-8 flex flex-col justify-between h-48">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">Avg. Revenue/Inst.</p>
          <span className="text-5xl font-black tracking-tighter">$16.9k</span>
        </div>
      </section>

      {/* Usage Heatmap */}
      <section className="space-y-6">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">Platform Usage Heatmap</h3>
        <div className="bg-surface-container-low p-8">
          <div className="grid grid-cols-7 gap-2">
            {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(day => (
              <p key={day} className="text-[9px] font-bold text-stone-400 text-center uppercase">{day}</p>
            ))}
            {Array.from({length: 28}, (_, i) => {
              const intensity = [20,40,60,80,95,30,10][i % 7] + Math.floor(Math.random() * 20);
              return (
                <div key={i} className="aspect-square bg-black transition-all hover:scale-110 cursor-pointer"
                  style={{ opacity: Math.min(intensity / 100, 1) }}
                  title={`Activity: ${intensity}%`}
                />
              );
            })}
          </div>
          <div className="flex items-center gap-2 mt-6 justify-end">
            <span className="text-[9px] text-stone-400 font-bold uppercase">Less</span>
            {[0.1, 0.3, 0.5, 0.7, 1].map((o, i) => (
              <div key={i} className="w-4 h-4 bg-black" style={{ opacity: o }} />
            ))}
            <span className="text-[9px] text-stone-400 font-bold uppercase">More</span>
          </div>
        </div>
      </section>

      {/* Institution Comparison */}
      <section className="space-y-6">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">Institution Comparison</h3>
        <div className="space-y-4">
          {[
            { name: "Evergreen IT", users: 12402, engagement: 94, revenue: "$198K" },
            { name: "Summit Medical", users: 4120, engagement: 88, revenue: "$85K" },
            { name: "Novus Design", users: 2890, engagement: 72, revenue: "$62K" },
            { name: "Meridian Law", users: 1840, engagement: 91, revenue: "$41K" },
          ].map(inst => (
            <div key={inst.name} className="bg-surface-container-lowest p-6 flex items-center justify-between hover:bg-stone-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-stone-100 flex items-center justify-center"><span className="material-symbols-outlined text-stone-500">domain</span></div>
                <div>
                  <p className="text-sm font-bold">{inst.name}</p>
                  <p className="text-[11px] text-stone-400">{inst.users.toLocaleString()} users</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-right">
                  <p className="text-[10px] text-stone-400 uppercase tracking-widest">Engagement</p>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-1 bg-surface-container-highest"><div className="h-full bg-primary" style={{width: `${inst.engagement}%`}} /></div>
                    <span className="text-xs font-bold">{inst.engagement}%</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-stone-400 uppercase tracking-widest">Revenue</p>
                  <p className="text-sm font-black">{inst.revenue}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
