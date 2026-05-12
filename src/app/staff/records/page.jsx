"use client";

import { useState } from "react";

const allRecords = [
  {name:"Emily Rodriguez", dept:"Computer Science", id:"ST-003201", status:"Active", attendance:"92%"},
  {name:"James Okonkwo", dept:"Mechanical Eng.", id:"ST-003202", status:"Active", attendance:"88%"},
  {name:"Yuki Tanaka", dept:"Business Admin", id:"ST-003203", status:"On Leave", attendance:"76%"},
  {name:"Priya Sharma", dept:"Medicine", id:"ST-003204", status:"Active", attendance:"96%"},
  {name:"Lucas Meyer", dept:"Architecture", id:"ST-003205", status:"Active", attendance:"90%"},
  {name:"Fatima Al-Rashid", dept:"Liberal Arts", id:"ST-003206", status:"Probation", attendance:"68%"},
];

export default function StaffRecords() {
  const [tab, setTab] = useState("Students");
  return (<>
    <section><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Data Management</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Records</h2></section>
    <div className="flex gap-3">{["Students","Teachers","All Records"].map((t) => (
      <button key={t} onClick={() => setTab(t)} className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest ${tab===t ? "bg-primary text-on-primary" : "bg-surface-container-low text-stone-500 hover:text-black"}`}>{t}</button>
    ))}</div>
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {allRecords.map(s => (
        <div key={s.id} className="bg-surface-container-lowest p-6 border border-stone-100 hover:border-stone-300 transition-all">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center"><span className="material-symbols-outlined text-stone-500">person</span></div>
            <div><p className="text-sm font-bold">{s.name}</p><p className="text-[11px] text-stone-400">{s.id}</p></div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs"><span className="text-stone-500">Department</span><span className="font-bold">{s.dept}</span></div>
            <div className="flex justify-between text-xs"><span className="text-stone-500">Attendance</span><span className="font-bold">{s.attendance}</span></div>
            <div className="flex justify-between text-xs"><span className="text-stone-500">Status</span>
              <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 ${s.status==="Active"?"bg-stone-100":"bg-amber-50 text-amber-700"}`}>{s.status}</span>
            </div>
          </div>
          <button className="mt-4 w-full py-2 border border-stone-200 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">View Full Record</button>
        </div>
      ))}
    </section>
  </>);
}
