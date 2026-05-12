"use client";

import { useState } from "react";

const students = [{n:"Alice Monroe",id:"ST-001"},{n:"Ben Cooper",id:"ST-002"},{n:"Clara Diaz",id:"ST-003"},{n:"Daniel Frost",id:"ST-004"},{n:"Emily Gao",id:"ST-005"}];

export default function TeacherAttendance() {
  const [attendance, setAttendance] = useState(Object.fromEntries(students.map(s => [s.id, "present"])));
  const [saved, setSaved] = useState(false);

  const setStatus = (id, status) => { setAttendance(prev => ({...prev, [id]: status})); setSaved(false); };
  const save = () => setSaved(true);

  const presentCount = Object.values(attendance).filter(v => v === "present").length;

  return (<>
    <div className="mb-8"><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Academic Tracking</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Attendance</h2></div>
    <div className="bg-surface-container-lowest p-8 border border-stone-100 mb-8">
      <div className="flex justify-between items-center mb-6">
        <div><h3 className="text-sm font-bold">ENGL-101 A — Introduction to Literary Theory</h3><p className="text-[11px] text-stone-400">Session: Mon Sep 12, 2024 • 09:00 AM</p></div>
        <button onClick={save} className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${saved ? "bg-emerald-500 text-white" : "bg-primary text-on-primary"}`}>
          {saved ? "✓ Saved" : "Save Attendance"}
        </button>
      </div>
      <table className="w-full text-left">
        <thead><tr className="text-[10px] font-bold uppercase tracking-widest text-stone-500 border-b border-stone-100">
          <th className="pb-3 w-8">#</th><th className="pb-3">Student</th><th className="pb-3">ID</th><th className="pb-3 text-center">Present</th><th className="pb-3 text-center">Absent</th><th className="pb-3 text-center">Late</th>
        </tr></thead>
        <tbody className="divide-y divide-stone-50">
          {students.map((s,i)=>(
            <tr key={s.id} className="hover:bg-stone-50">
              <td className="py-3 text-xs text-stone-400">{i+1}</td>
              <td className="py-3 text-sm font-bold">{s.n}</td>
              <td className="py-3 text-xs text-stone-400">{s.id}</td>
              <td className="py-3 text-center"><input type="radio" name={s.id} checked={attendance[s.id]==="present"} onChange={() => setStatus(s.id, "present")} className="text-black focus:ring-black"/></td>
              <td className="py-3 text-center"><input type="radio" name={s.id} checked={attendance[s.id]==="absent"} onChange={() => setStatus(s.id, "absent")} className="text-black focus:ring-black"/></td>
              <td className="py-3 text-center"><input type="radio" name={s.id} checked={attendance[s.id]==="late"} onChange={() => setStatus(s.id, "late")} className="text-black focus:ring-black"/></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="bg-surface-container-low p-8">
      <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Attendance Reports</h3>
      <div className="grid grid-cols-3 gap-4">
        {[{label:"Avg. Attendance",value:`${Math.round((presentCount/students.length)*100)}%`},{label:"Most Absent",value:"Daniel Frost"},{label:"Perfect Attendance",value:"8 Students"}].map(s=>(
          <div key={s.label} className="bg-surface-container-lowest p-4 border border-stone-100">
            <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">{s.label}</p>
            <p className="text-xl font-black tracking-tighter mt-1">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  </>);
}
