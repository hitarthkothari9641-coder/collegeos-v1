export default function StaffOrgStructure() {
  return (<>
    <section><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Hierarchy Management</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Org Structure</h2>
      <p className="text-on-surface-variant font-medium mt-2 max-w-md">Visual hierarchy builder. Drag roles to restructure the organizational chart.</p></section>
    <div className="bg-surface-container-low p-8 min-h-[500px]">
      <div className="flex flex-col items-center gap-6">
        {/* Level 0 */}
        <div className="bg-primary text-on-primary p-6 w-64 text-center shadow-xl"><span className="material-symbols-outlined mb-2">account_balance</span><p className="font-bold">Chancellor</p><p className="text-[10px] text-on-primary/60 uppercase tracking-widest mt-1">Executive Leadership</p></div>
        <div className="w-0.5 h-8 bg-black"></div>
        {/* Level 1 */}
        <div className="flex gap-6">
          {[{title:"Vice Chancellor",icon:"school"},{title:"Registrar",icon:"badge"},{title:"CFO",icon:"payments"}].map(r=>(
            <div key={r.title} className="bg-surface-container-lowest p-5 w-48 text-center border border-stone-200 hover:border-black transition-all cursor-move">
              <span className="material-symbols-outlined text-stone-500 mb-2">{r.icon}</span>
              <p className="font-bold text-sm">{r.title}</p>
            </div>
          ))}
        </div>
        <div className="w-0.5 h-8 bg-stone-300"></div>
        {/* Level 2 */}
        <div className="flex gap-4 flex-wrap justify-center">
          {["HOD - CS","HOD - Mech","HOD - Medicine","HOD - Arts","HOD - Business"].map(h=>(
            <div key={h} className="bg-surface-container-lowest p-4 w-40 text-center border border-stone-100 hover:border-stone-300 transition-all cursor-move">
              <span className="material-symbols-outlined text-stone-400 text-sm mb-1">person</span>
              <p className="font-bold text-xs">{h}</p>
            </div>
          ))}
        </div>
        <div className="w-0.5 h-8 bg-stone-200"></div>
        {/* Level 3 */}
        <div className="flex gap-3 flex-wrap justify-center">
          {["Faculty","Lab Assistants","Coordinators","Teaching Assistants"].map(f=>(
            <div key={f} className="bg-stone-100 p-3 text-center"><p className="text-[10px] font-bold uppercase tracking-widest text-stone-500">{f}</p></div>
          ))}
        </div>
      </div>
    </div>
  </>);
}
