export default function TeacherClubsEvents() {
  return (<><div className="mb-8"><h2 className="text-5xl font-bold tracking-tighter text-primary">Clubs & Events</h2></div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-surface-container-lowest p-8 border border-stone-100">
        <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Clubs I Mentor</h3>
        {[{name:"Debate Club",members:32,role:"Faculty Advisor"},{name:"Literary Society",members:18,role:"Mentor"}].map(c=>(
          <div key={c.name} className="flex items-center justify-between p-4 border-b border-stone-50 last:border-0">
            <div><p className="text-sm font-bold">{c.name}</p><p className="text-[11px] text-stone-400">{c.members} members • {c.role}</p></div>
            <button className="text-[10px] font-bold uppercase tracking-widest bg-stone-100 px-3 py-2 hover:bg-black hover:text-white transition-all">Manage</button>
          </div>
        ))}
      </div>
      <div className="bg-surface-container-lowest p-8 border border-stone-100">
        <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Upcoming Events</h3>
        {[{name:"Inter-College Debate Finals",date:"Oct 15",role:"Judge"},{name:"Literary Symposium",date:"Nov 02",role:"Organizer"}].map(e=>(
          <div key={e.name} className="flex items-center justify-between p-4 border-b border-stone-50 last:border-0">
            <div><p className="text-sm font-bold">{e.name}</p><p className="text-[11px] text-stone-400">{e.date} • {e.role}</p></div>
            <span className="text-[9px] font-bold uppercase tracking-widest bg-stone-100 px-2 py-1">{e.role}</span>
          </div>
        ))}
      </div>
    </div>
  </>);
}
