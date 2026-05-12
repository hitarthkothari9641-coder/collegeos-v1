"use client";

import { useState } from "react";

const attendanceData = [
  {subject:"Advanced Macroeconomics",attended:28,total:30,pct:93},
  {subject:"Statistical Modeling",attended:24,total:28,pct:86},
  {subject:"Global Business Ethics",attended:14,total:14,pct:100},
  {subject:"Financial Accounting II",attended:26,total:30,pct:87},
];

const gradesData = [
  {sub:"Advanced Macroeconomics",mid:"88",assign:"92",final:"90",grade:"A"},
  {sub:"Statistical Modeling",mid:"76",assign:"85",final:"82",grade:"B+"},
  {sub:"Global Business Ethics",mid:"95",assign:"98",final:"-",grade:"In Progress"},
  {sub:"Financial Accounting II",mid:"82",assign:"78",final:"-",grade:"In Progress"},
];

export default function StudentAcademics() {
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [viewMode, setViewMode] = useState("all");

  const handleSort = (field) => {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("asc"); }
  };

  const sortedGrades = [...gradesData].sort((a, b) => {
    if (!sortField) return 0;
    return sortDir === "asc" ? (a[sortField] > b[sortField] ? 1 : -1) : (a[sortField] < b[sortField] ? 1 : -1);
  });

  const filteredAttendance = viewMode === "all" ? attendanceData : viewMode === "high" ? attendanceData.filter(s => s.pct >= 90) : attendanceData.filter(s => s.pct < 90);

  return (<>
    <div className="mb-8"><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Performance Center</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Academics</h2></div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-primary text-on-primary p-8 flex flex-col justify-between h-48 relative overflow-hidden">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 z-10">Cumulative GPA</p>
        <span className="text-5xl font-black tracking-tighter text-white z-10">3.84</span>
        <div className="absolute -right-4 -bottom-4 opacity-10"><span className="material-symbols-outlined text-[120px] text-white">school</span></div>
      </div>
      <div className="bg-surface-container-low p-8 flex flex-col justify-between h-48">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">Credits Earned</p>
        <div className="flex items-baseline gap-2"><span className="text-5xl font-black tracking-tighter">96</span><span className="text-xs font-bold text-stone-400">/128</span></div>
      </div>
      <div className="bg-surface-container-low p-8 flex flex-col justify-between h-48">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">Semester Rank</p>
        <div className="flex items-baseline gap-2"><span className="text-5xl font-black tracking-tighter">#12</span><span className="text-xs font-bold text-emerald-600">↑ 3</span></div>
      </div>
    </div>

    <section className="bg-surface-container-lowest p-8 border border-stone-100 mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold uppercase tracking-widest">Attendance Breakdown</h3>
        <div className="flex gap-2">
          {[{l:"All",v:"all"},{l:"≥90%",v:"high"},{l:"<90%",v:"low"}].map(f => (
            <button key={f.v} onClick={() => setViewMode(f.v)} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest transition-all ${viewMode === f.v ? "bg-primary text-on-primary" : "bg-stone-100 text-stone-500 hover:text-black"}`}>{f.l}</button>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        {filteredAttendance.map(s=>(
          <div key={s.subject} className="flex items-center gap-4">
            <span className="w-48 text-sm font-medium truncate">{s.subject}</span>
            <div className="flex-1 h-2 bg-surface-container-highest"><div className={`h-full transition-all duration-700 ${s.pct>=90?"bg-primary":"bg-amber-500"}`} style={{width:`${s.pct}%`}}/></div>
            <span className="text-xs font-bold w-12 text-right">{s.pct}%</span>
            <span className="text-[10px] text-stone-400 w-16">{s.attended}/{s.total}</span>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-surface-container-lowest p-8 border border-stone-100">
      <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Semester Grades</h3>
      <table className="w-full text-left">
        <thead><tr className="text-[10px] font-bold uppercase tracking-widest text-stone-500 border-b border-stone-100">
          <th className="pb-3 cursor-pointer hover:text-black" onClick={() => handleSort("sub")}>Subject</th>
          <th className="pb-3 cursor-pointer hover:text-black" onClick={() => handleSort("mid")}>Mid-Term</th>
          <th className="pb-3">Assignment</th><th className="pb-3">Final</th>
          <th className="pb-3 text-right cursor-pointer hover:text-black" onClick={() => handleSort("grade")}>Grade</th>
        </tr></thead>
        <tbody className="divide-y divide-stone-50">
          {sortedGrades.map(g=>(
            <tr key={g.sub} className="hover:bg-stone-50">
              <td className="py-4 text-sm font-bold">{g.sub}</td>
              <td className="py-4 text-sm">{g.mid}</td>
              <td className="py-4 text-sm">{g.assign}</td>
              <td className="py-4 text-sm">{g.final}</td>
              <td className="py-4 text-sm font-bold text-right"><span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest ${g.grade.startsWith("A")?"bg-primary text-on-primary":g.grade.startsWith("B")?"bg-stone-200":"bg-stone-100 text-stone-500"}`}>{g.grade}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  </>);
}
