export default function StudentLeave() {
  return (<>
    <div className="mb-8"><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Absence Management</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Leave System</h2></div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-surface-container-lowest p-8 border border-stone-100">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Apply for Leave</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">From</label>
                <input type="date" className="w-full px-4 py-3 bg-surface-container-low border-b-2 border-transparent typewriter-input text-sm"/></div>
              <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">To</label>
                <input type="date" className="w-full px-4 py-3 bg-surface-container-low border-b-2 border-transparent typewriter-input text-sm"/></div>
            </div>
            <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Type</label>
              <select className="w-full px-4 py-3 bg-surface-container-low text-sm focus:ring-0 border-none"><option>Medical</option><option>Personal</option><option>Event</option></select></div>
            <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Reason</label>
              <textarea className="w-full px-4 py-3 bg-surface-container-low typewriter-input text-sm h-20 resize-none border-b-2 border-transparent" placeholder="Details..."/></div>
            <button className="bg-primary text-on-primary px-6 py-3 font-bold text-xs uppercase tracking-widest">Submit</button>
          </div>
        </div>
        <h3 className="text-sm font-bold uppercase tracking-widest">History</h3>
        {[{d:"Sep 10-12",t:"Medical",s:"Approved"},{d:"Aug 22",t:"Personal",s:"Approved"},{d:"Jul 15-16",t:"Event",s:"Auto-Approved"},{d:"Jun 05",t:"Family",s:"Rejected"}].map(l=>(
          <div key={l.d} className="bg-surface-container-lowest p-5 flex items-center justify-between border border-stone-100">
            <div className="flex items-center gap-4">
              <div className={`w-1 h-10 ${l.s.includes("Approved")?"bg-emerald-500":"bg-error"}`}/>
              <div><p className="text-sm font-bold">{l.t}</p><p className="text-[11px] text-stone-400">{l.d}</p></div>
            </div>
            <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 ${l.s.includes("Approved")?"bg-stone-100":"bg-error-container text-error"}`}>{l.s}</span>
          </div>
        ))}
      </div>
      <div className="space-y-6">
        <div className="bg-surface-container-low p-8">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-primary mb-4">Leave Balance</h3>
          {[{t:"Medical",u:3,m:10},{t:"Personal",u:1,m:5},{t:"Event",u:2,m:8}].map(b=>(
            <div key={b.t} className="mb-3"><div className="flex justify-between text-xs font-bold mb-1"><span>{b.t}</span><span>{b.u}/{b.m}</span></div>
              <div className="h-1.5 bg-surface-container-highest"><div className="h-full bg-primary" style={{width:`${(b.u/b.m)*100}%`}}/></div></div>
          ))}
        </div>
      </div>
    </div>
  </>);
}
