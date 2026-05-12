"use client";

import { useState } from "react";

const initialApprovals = [
  {t:"Leave Request — Sarah Chen",type:"Student Leave",date:"Sep 14-16",status:"Pending"},
  {t:"Group Project Extension — Team Alpha",type:"Academic",date:"Due: Oct 20",status:"Pending"},
  {t:"Event Participation — Debate Club Finals",type:"Auto-Leave",date:"Oct 12",status:"Approved"},
  {t:"Leave Request — Marcus Webb",type:"Medical",date:"Sep 18",status:"Rejected"},
];

export default function TeacherApprovals() {
  const [approvals, setApprovals] = useState(initialApprovals);

  const updateStatus = (title, newStatus) => {
    setApprovals(prev => prev.map(a => a.t === title ? {...a, status: newStatus} : a));
  };

  return (<>
    <div className="mb-8"><h2 className="text-5xl font-bold tracking-tighter text-primary">Approvals</h2></div>
    <div className="space-y-3">
      {approvals.map(a=>(
        <div key={a.t} className="bg-surface-container-lowest p-6 flex items-center justify-between border border-stone-100 hover:border-stone-300 transition-all">
          <div className="flex items-center gap-4">
            <div className={`w-1 h-10 ${a.status==="Pending"?"bg-amber-500":a.status==="Approved"?"bg-emerald-500":"bg-error"}`}/>
            <div><p className="text-sm font-bold">{a.t}</p><p className="text-[11px] text-stone-400">{a.type} • {a.date}</p></div>
          </div>
          <div className="flex gap-2 items-center">
            <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 ${a.status==="Pending"?"bg-amber-50 text-amber-700":a.status==="Approved"?"bg-stone-100":"bg-error-container text-error"}`}>{a.status}</span>
            {a.status==="Pending"&&<>
              <button onClick={() => updateStatus(a.t, "Rejected")} className="text-[10px] font-bold uppercase tracking-widest bg-stone-100 px-3 py-2 hover:bg-stone-200">Reject</button>
              <button onClick={() => updateStatus(a.t, "Approved")} className="text-[10px] font-bold uppercase tracking-widest bg-primary text-on-primary px-3 py-2">Approve</button>
            </>}
          </div>
        </div>
      ))}
    </div>
  </>);
}
