"use client";

import { useState } from "react";

const allClasses = [
  {name:"Advanced Macroeconomics",teacher:"Prof. Eleanor Vance",room:"Room 402",time:"Mon/Wed 14:00",assignments:3,materials:12},
  {name:"Statistical Modeling",teacher:"Dr. James Hartley",room:"Lab 201",time:"Tue/Thu 10:00",assignments:2,materials:8},
  {name:"Global Business Ethics",teacher:"Prof. Sarah Jenkins",room:"Room 305",time:"Fri 09:00",assignments:1,materials:6},
  {name:"Financial Accounting II",teacher:"Dr. Amara Osei",room:"Room 118",time:"Mon/Wed 16:00",assignments:4,materials:15},
];

export default function StudentClasses() {
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState(null);

  const filtered = allClasses.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.teacher.toLowerCase().includes(search.toLowerCase())
  );

  return (<>
    <div className="mb-8">
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Academic Hub</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">My Classes</h2>
    </div>

    {/* Search */}
    <div className="mb-6 relative max-w-md">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-lg">search</span>
      <input
        type="text"
        placeholder="Search classes or teachers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-surface-container-low px-10 py-3 text-sm border-b-2 border-transparent focus:border-primary focus:outline-none transition-colors"
      />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {filtered.map(c=>(
        <div key={c.name} className="bg-surface-container-lowest p-8 border border-stone-100 hover:border-black transition-all group cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-stone-100 flex items-center justify-center"><span className="material-symbols-outlined text-primary">auto_stories</span></div>
            <span className="text-[9px] font-bold uppercase tracking-widest bg-stone-100 px-2 py-1 text-stone-500">{c.time}</span>
          </div>
          <h3 className="text-xl font-bold tracking-tight mb-1 group-hover:underline">{c.name}</h3>
          <p className="text-xs text-stone-500 mb-4">{c.teacher} • {c.room}</p>
          <div className="flex gap-6 pt-4 border-t border-stone-100">
            <div><p className="text-[10px] text-stone-400 uppercase tracking-widest">Assignments</p><p className="text-lg font-black">{c.assignments}</p></div>
            <div><p className="text-[10px] text-stone-400 uppercase tracking-widest">Materials</p><p className="text-lg font-black">{c.materials}</p></div>
          </div>
          <div className="mt-6 flex gap-2">
            <button
              onClick={() => setSelectedClass(selectedClass === c.name ? null : c.name)}
              className="flex-1 py-2 bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              {selectedClass === c.name ? "Close" : "Enter Class"}
            </button>
            <button className="py-2 px-4 border border-stone-200 text-[10px] font-bold uppercase tracking-widest hover:bg-stone-50">
              <span className="material-symbols-outlined text-sm">more_horiz</span>
            </button>
          </div>
          {selectedClass === c.name && (
            <div className="mt-4 pt-4 border-t border-stone-100 animate-fade-in-up space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Quick Actions</p>
              <div className="grid grid-cols-2 gap-2">
                {["View Materials", "Assignments", "Announcements", "Classmates"].map(action => (
                  <button key={action} className="p-2 bg-surface-container-low text-[10px] font-bold uppercase tracking-widest hover:bg-stone-200 transition-colors">
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>

    {filtered.length === 0 && (
      <div className="text-center py-20">
        <span className="material-symbols-outlined text-4xl text-stone-300">search_off</span>
        <p className="text-sm text-stone-400 mt-2">No classes found matching &ldquo;{search}&rdquo;</p>
      </div>
    )}
  </>);
}
