"use client";

import { useState } from "react";

export default function TeacherClasses() {
  const [selected, setSelected] = useState(null);
  const classes = [
    {name:"Introduction to Literary Theory",students:28,section:"ENGL-101 A",assignments:5,pending:3},
    {name:"Advanced Creative Writing",students:12,section:"ENGL-401 A",assignments:8,pending:0},
    {name:"Office Hours",students:0,section:"Faculty Sessions",assignments:0,pending:4},
  ];

  return (<>
    <div className="mb-8"><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Academic Management</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">My Classes</h2></div>
    <div className="flex gap-3 mb-6">
      <button className="bg-primary text-on-primary px-5 py-2.5 text-xs font-bold uppercase tracking-widest flex items-center gap-2"><span className="material-symbols-outlined text-sm">add</span>Create Class</button>
      <button className="bg-surface-container-low px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-stone-500">Upload Materials</button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {classes.map(c=>(
        <div key={c.name} className="bg-surface-container-lowest p-6 border border-stone-100 hover:border-black transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-[9px] font-bold uppercase tracking-widest bg-stone-100 px-2 py-1">{c.section}</span>
            {c.pending>0&&<span className="text-[9px] font-bold uppercase tracking-widest bg-error text-white px-2 py-1">{c.pending} Pending</span>}
          </div>
          <h3 className="text-lg font-bold tracking-tight mb-2">{c.name}</h3>
          <p className="text-xs text-stone-500 mb-4">{c.students} Students • {c.assignments} Assignments</p>
          <div className="flex gap-2">
            <button onClick={() => setSelected(selected === c.name ? null : c.name)} className="flex-1 py-2 bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest">{selected === c.name ? "Close" : "Manage"}</button>
            <button className="py-2 px-3 border border-stone-200 text-[10px] font-bold uppercase tracking-widest hover:bg-stone-50"><span className="material-symbols-outlined text-sm">assignment</span></button>
          </div>
          {selected === c.name && (
            <div className="mt-4 pt-4 border-t border-stone-100 animate-fade-in-up grid grid-cols-2 gap-2">
              {["Roster","Grades","Materials","Settings"].map(a => (
                <button key={a} className="p-2 bg-surface-container-low text-[10px] font-bold uppercase tracking-widest hover:bg-stone-200 transition-colors">{a}</button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  </>);
}
